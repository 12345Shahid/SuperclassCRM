import { useEffect, useState } from 'react';
import api from '../api';

function Dashboard() {
    const [clients, setClients] = useState([]);
    const [newClientName, setNewClientName] = useState('');

    useEffect(() => {
        fetchClients();
    }, []);

    const fetchClients = async () => {
        const res = await api.get('crm/monitor/clients/');
        setClients(res.data);
    };

    const addClient = async () => {
        await api.post('crm/monitor/clients/', {
            naam: newClientName,
            jogajog_number: '123456', // default dummy
            email_thikana: 'test@weird.com', // default dummy
            avasta: 'Notun'
        });
        setNewClientName('');
        fetchClients();
    };

    return (
        <div>
            <h2>Apnar Board</h2>
            <div className="kharap-container">
                <input 
                    value={newClientName} 
                    onChange={e => setNewClientName(e.target.value)} 
                    placeholder="Notun Client Er Naam" 
                    className="boro-input"
                />
                <button onClick={addClient} className="boro-button">Jog Korun</button>
            </div>
            
            <div className="pipeline-doba">
                {/* Weird manual loop rendering */}
                {clients.map(client => (
                    <div key={client.id} className="stage-baaksho">
                        <h3>{client.naam}</h3>
                        <p>{client.avasta}</p>
                        <p>{client.email_thikana}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Dashboard;
