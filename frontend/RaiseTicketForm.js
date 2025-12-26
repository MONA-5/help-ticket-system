import React, { useState } from 'react';

function RaiseTicketForm() {
    // 1. States define karein
    const [location, setLocation] = useState('');
    const [priority, setPriority] = useState('Low');
    const [file, setFile] = useState(null);

    // 2. YAHAN PASTE KAREIN (handleSubmit function)
    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('location', location);
        formData.append('priority', priority);
        formData.append('photo', file); // file state se data lega
        
        try {
            const response = await fetch('http://localhost:5000/api/tickets', {
                method: 'POST',
                body: formData 
                // Yaad rakhein: FormData ke saath 'Content-Type' header nahi lagate
            });
            if(response.ok) {
                alert("Ticket Raised Successfully!");
            }
        } catch (error) {
            console.error("Error raising ticket:", error);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            {/* Location Dropdown */}
            <select onChange={(e) => setLocation(e.target.value)}>
                <option value="Rcc Office">Rcc Office</option>
                <option value="Site A">Site A</option>
            </select>

            {/* Photo Upload Input */}
            <input 
                type="file" 
                onChange={(e) => setFile(e.target.files[0])} 
            />

            <button type="submit">Submit Ticket</button>
        </form>
    );
}

export default RaiseTicketForm;