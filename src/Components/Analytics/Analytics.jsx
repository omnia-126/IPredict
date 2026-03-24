import React from 'react';
import { useData } from '../../context/DataContext';
import { Activity, Brain, Target, TrendingUp, BarChart3, PieChart } from 'lucide-react';

function Analytics() {
  const { sensors, alerts } = useData();

  // Logic: Calculate Average Health Score
  const calculateHealthScore = () => {
    if (sensors.length === 0) return 0;
    let totalScore = 0;
    sensors.forEach(sensor => {
      if (sensor.status === 'Active') totalScore += 100;
      else if (sensor.status === 'Warning') totalScore += 50;
      else if (sensor.status === 'Offline') totalScore += 0;
    });
    return Math.round(totalScore / sensors.length);
  };

  const healthScore = calculateHealthScore();
  const predictionAccuracy = 94; // Mocked high accuracy for demo

  // Logic: Alert Distribution
  const criticalCount = alerts.filter(a => a.severity === 'Critical').length;
  const warningCount = alerts.filter(a => a.severity === 'Warning').length;
  const infoCount = alerts.filter(a => a.severity === 'Info').length;
  const totalAlerts = alerts.length || 1; // Prevent division by zero

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-32">
      <main className="max-w-[1600px] mx-auto px-6 py-8">
        <div className="mb-8 flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Analytics & Intelligence</h2>
            <p className="text-slate-500 mt-2">AI-driven insights and system performance</p>
          </div>
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm">
            Export Report
          </button>
        </div>

        {/* Top KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* Health Score */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <span className="text-sm font-bold text-slate-500 tracking-wider">SYSTEM HEALTH SCORE</span>
              <div className="p-2 bg-emerald-50 rounded-lg">
                <Activity className="w-5 h-5 text-emerald-600" />
              </div>
            </div>
            <div className="mt-4 flex items-end gap-3">
              <div className={`text-5xl font-black ${healthScore > 80 ? 'text-emerald-600' : healthScore > 50 ? 'text-orange-500' : 'text-red-500'}`}>
                {healthScore}%
              </div>
            </div>
            <div className="mt-3 text-xs font-medium text-slate-500">
              Based on {sensors.length} active sensors
            </div>
          </div>

          {/* Prediction Accuracy */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <span className="text-sm font-bold text-slate-500 tracking-wider">PREDICTION ACCURACY</span>
              <div className="p-2 bg-purple-50 rounded-lg">
                <Brain className="w-5 h-5 text-purple-600" />
              </div>
            </div>
            <div className="mt-4 flex items-end gap-3">
              <div className="text-5xl font-black text-purple-600">
                {predictionAccuracy}%
              </div>
              <div className="text-sm font-medium text-emerald-500 flex items-center mb-1.5">
                <TrendingUp className="w-4 h-4 mr-1" /> +2.4%
              </div>
            </div>
            <div className="mt-3 text-xs font-medium text-slate-500">
              AI model confidence over last 30 days
            </div>
          </div>

          {/* Alerts Prevented */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <span className="text-sm font-bold text-slate-500 tracking-wider">FAILURES PREVENTED</span>
              <div className="p-2 bg-blue-50 rounded-lg">
                <Target className="w-5 h-5 text-blue-600" />
              </div>
            </div>
            <div className="mt-4 flex items-end gap-3">
              <div className="text-5xl font-black text-blue-600">
                12
              </div>
            </div>
            <div className="mt-3 text-xs font-medium text-slate-500">
              Estimated saving: $45,000
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Trend Chart Placeholder */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-slate-900">Health Trend (30 Days)</h3>
              <BarChart3 className="w-5 h-5 text-slate-400" />
            </div>
            <div className="h-[250px] w-full flex items-center justify-center bg-slate-50 rounded-xl border border-dashed border-slate-200">
              <div className="text-center">
                <TrendingUp className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="text-sm font-medium text-slate-500">Historical Trend Chart</p>
                <p className="text-xs text-slate-400">Waiting for chart library integration...</p>
              </div>
            </div>
          </div>

          {/* Alert Distribution */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-slate-900">Alert Distribution</h3>
              <PieChart className="w-5 h-5 text-slate-400" />
            </div>

            <div className="space-y-6 mt-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-semibold flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-red-500"></div> Critical</span>
                  <span className="font-bold">{criticalCount}</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5">
                  <div className="bg-red-500 h-2.5 rounded-full" style={{ width: `${(criticalCount / totalAlerts) * 100}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-semibold flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-orange-500"></div> Warning</span>
                  <span className="font-bold">{warningCount}</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5">
                  <div className="bg-orange-500 h-2.5 rounded-full" style={{ width: `${(warningCount / totalAlerts) * 100}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-semibold flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-blue-500"></div> Info</span>
                  <span className="font-bold">{infoCount}</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5">
                  <div className="bg-blue-500 h-2.5 rounded-full" style={{ width: `${(infoCount / totalAlerts) * 100}%` }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </main>
    </div>
  );
}

export default Analytics;
