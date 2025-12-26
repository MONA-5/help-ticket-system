import React, { useState, useEffect, useRef } from 'react';
import io from 'socket.io-client';
import '../App.css';

const socket = io('http://localhost:5000');

const Dashboard = () => {
    const [tickets, setTickets] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const fileInputRef = useRef(null); // Upload ke liye
    
    const [formData, setFormData] = useState({
        location: '', issue: '', pcAssigned: '', problemSolver: '', priority: 'Low', desiredDate: ''
    });

    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/tickets');
                const data = await res.json();
                setTickets(data);
            } catch (err) { console.error("Backend not running!"); }
        };
        fetchInitialData();

        socket.on('newTicket', (ticket) => {
            setTickets((prev) => [ticket, ...prev]);
        });
        return () => socket.off('newTicket');
    }, []);

    // Upload button function
    const handleUploadClick = () => {
        fileInputRef.current.click();
    };

    // Capture (Camera) function
    const handleCapture = () => {
        alert("Camera opening... (Mobile device required for full capture)");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await fetch('http://localhost:5000/api/tickets', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });
        setIsModalOpen(false);
        setFormData({ location: '', issue: '', pcAssigned: '', problemSolver: '', priority: 'Low', desiredDate: '' });
    };

    return (
        <div className="dashboard-container">
            <header className="mona-header">
                <h1>Mona Bhargav</h1>
                <button className="raise-btn" onClick={() => setIsModalOpen(true)}>+ Raise Ticket</button>
            </header>

            <div className="table-wrapper">
                <table className="fms-table">
                    <thead>
                        <tr>
                            <th>PC Accountable</th>
                            <th>Issue</th>
                            <th>Problem Solver</th>
                            <th>Priority</th>
                            <th>Desired Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tickets.map((t, i) => (
                            <tr key={i}>
                                <td>{t.pcAssigned}</td>
                                <td>{t.issue}</td>
                                <td>{t.problemSolver}</td>
                                <td className={`prio-${t.priority.toLowerCase()}`}>{t.priority}</td>
                                <td>{t.desiredDate}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {isModalOpen && (
                <div className="modal-overlay">
                    <div className="modal-box">
                        <div className="modal-header">
                            <h3>Raise Ticket</h3>
                            <span className="close-x" onClick={() => setIsModalOpen(false)}>&times;</span>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <label>LOCATION</label>
                            <input type="text" placeholder="Select Location" onChange={(e) => setFormData({...formData, location: e.target.value})} required />
                            
                            <label>ISSUE</label>
                            <textarea placeholder="Describe the problem" onChange={(e) => setFormData({...formData, issue: e.target.value})} required />
                            
                            <div className="form-row">
                                <div className="input-half">
                                    <label>PC Assigned</label>
                                    <input type="text" placeholder="Select PC" onChange={(e) => setFormData({...formData, pcAssigned: e.target.value})} />
                                </div>
                                <div className="input-half">
                                    <label>Problem Solver</label>
                                    <input type="text" placeholder="Select Solver" onChange={(e) => setFormData({...formData, problemSolver: e.target.value})} />
                                </div>
                            </div>

                            <div className="form-row">
                                <div className="input-half">
                                    <label>Priority</label>
                                    <select onChange={(e) => setFormData({...formData, priority: e.target.value})}>
                                        <option value="Low">Low</option>
                                        <option value="Medium">Medium</option>
                                        <option value="High">High</option>
                                    </select>
                                </div>
                                <div className="input-half">
                                    <label>Desired Date</label>
                                    <input type="date" onChange={(e) => setFormData({...formData, desiredDate: e.target.value})} required />
                                </div>
                            </div>

                            <div className="upload-section">
                                <button type="button" className="action-btn" onClick={handleCapture}>📷 Capture</button>
                                <button type="button" className="action-btn" onClick={handleUploadClick}>📤 Upload</button>
                                <input type="file" ref={fileInputRef} style={{display: 'none'}} />
                            </div>
                            
                            <button type="submit" className="submit-final-btn">Submit Ticket</button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
