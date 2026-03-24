import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

export const useData = () => {
    return useContext(DataContext);
};

// --- Initial Mock Data ---
const initialUsers = [
    { id: 1, name: "Ahmed Hassan", email: "ahmed.hassan@ipredict.com", role: "Admin", initials: "AH", color: "bg-blue-600", assignedDevicesCount: 12, status: "Active", lastLogin: "2 hours ago", created: "Jan 15, 2025" },
    { id: 2, name: "Sarah Mohamed", email: "sarah.mohamed@ipredict.com", role: "Technician", initials: "SM", color: "bg-blue-600", assignedDevicesCount: 8, status: "Active", lastLogin: "1 day ago", created: "Jan 20, 2025" },
    { id: 3, name: "Khaled Ali", email: "khaled.ali@ipredict.com", role: "Technician", initials: "KA", color: "bg-blue-600", assignedDevicesCount: 15, status: "Active", lastLogin: "5 mins ago", created: "Feb 02, 2025" },
];

const initialDevices = [
    { id: "DEV-001", name: "Temperature Sensor A1", type: "Temperature Sensor", status: "Online", assignedTo: { name: "Ahmed Hassan", initials: "AH", color: "bg-blue-600" }, lastSeen: "2 minutes ago" },
    { id: "DEV-002", name: "Pressure Monitor B2", type: "Pressure Sensor", status: "Online", assignedTo: { name: "Sarah Mohamed", initials: "SM", color: "bg-blue-600" }, lastSeen: "5 minutes ago" },
    { id: "DEV-003", name: "Humidity Detector C3", type: "Humidity Sensor", status: "Offline", assignedTo: { name: "Khaled Ali", initials: "KA", color: "bg-blue-600" }, lastSeen: "2 hours ago" },
    { id: "DEV-004", name: "Motion Sensor D4", type: "Motion Detector", status: "Online", assignedTo: null, lastSeen: "1 minute ago" },
];

const initialSensors = [
    { id: "SENS-001", type: "Temperature", device: "DEV-001", deviceName: "Temperature Sensor A1", status: "Active", reading: "22.5°C", updated: "2 minutes ago", location: "Building A - Floor 1" },
    { id: "SENS-002", type: "Vibration", device: "DEV-001", deviceName: "Temperature Sensor A1", status: "Active", reading: "0.3 mm/s", updated: "3 minutes ago", location: "Building A - Floor 1" },
    { id: "SENS-003", type: "Pressure", device: "DEV-002", deviceName: "Pressure Monitor B2", status: "Warning", reading: "95.2 kPa", updated: "5 minutes ago", location: "Building B - Basement" },
    { id: "SENS-004", type: "Humidity", device: "DEV-003", deviceName: "Humidity Detector C3", status: "Offline", reading: "65%", updated: "2 hours ago", location: "Server Room" },
];

const initialAlerts = [
    { id: "ALR-2025-001", severity: "Critical", deviceId: "DEV-002", deviceName: "Pressure Monitor B2", sensorId: "SENS-003", sensorType: "Pressure", triggerReason: "Pressure reading exceeded max threshold", triggeredAt: "2 minutes ago", status: "New", location: "Building A - Floor 3", currentReading: "120 psi", thresholdLimit: "100 psi", rootCause: "Potential valve malfunction.", recommendedActions: ["Inspect valve", "Check downstream"], impact: { severity: "High", affected: "1 Device, 1 Sensor", priority: "Critical" }, timeline: [] },
    { id: "ALR-2025-002", severity: "Warning", deviceId: "DEV-006", deviceName: "Water Flow Meter F6", sensorId: "SENS-007", sensorType: "Sound Sensor", triggerReason: "Sound level approaching max", triggeredAt: "15 minutes ago", status: "Acknowledged", location: "Building F", currentReading: "82 dB", thresholdLimit: "85 dB", rootCause: "Sensor reading exceeded limits.", recommendedActions: ["Monitor readings"], impact: { severity: "Medium", affected: "1 Device", priority: "High" }, timeline: [] },
];

export const DataProvider = ({ children }) => {
    const [users, setUsers] = useState(initialUsers);
    const [devices, setDevices] = useState(initialDevices);
    const [sensors, setSensors] = useState(initialSensors);
    const [alerts, setAlerts] = useState(initialAlerts);
    const [loading, setLoading] = useState(true);

    // In a real app with Firebase, this useEffect would setup real-time listeners.
    useEffect(() => {
        // Simulate fetching data
        setLoading(false);
    }, []);

    // --- CRUD Methods for Readiness ---

    const addUser = (userData) => {
        setUsers(prev => [...prev, { ...userData, id: Date.now() }]);
    };

    const updateUser = (id, updates) => {
        setUsers(prev => prev.map(u => u.id === id ? { ...u, ...updates } : u));
    };

    const addDevice = (deviceData) => {
        setDevices(prev => [...prev, { ...deviceData }]);
    };

    const updateDevice = (id, updates) => {
        setDevices(prev => prev.map(d => d.id === id ? { ...d, ...updates } : d));
    };

    const addSensor = (sensorData) => {
        setSensors(prev => [...prev, { ...sensorData }]);
    };

    const updateSensor = (id, updates) => {
        setSensors(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
    };

    const updateAlertStatus = (id, newStatus) => {
        setAlerts(prev => prev.map(a => a.id === id ? { ...a, status: newStatus } : a));
    };

    const value = {
        users, addUser, updateUser,
        devices, addDevice, updateDevice,
        sensors, addSensor, updateSensor,
        alerts, updateAlertStatus,
        loading
    };

    return (
        <DataContext.Provider value={value}>
            {!loading && children}
        </DataContext.Provider>
    );
};
