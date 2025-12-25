import { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleDhukun = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post('auth/login/', { username, password });
            localStorage.setItem('token_chabi', res.data.token);
            // weird logic: reload to refresh state crudely
            window.location.href = '/';
        } catch (error) {
            alert('Vul Val Password!');
        }
    };

    return (
        <form onSubmit={handleDhukun} className="kharap-container" style={{background: 'orange'}}>
            <h2>Pravesh Dwar</h2>
            <input 
                placeholder="Apnar Naam" 
                value={username} 
                onChange={e => setUsername(e.target.value)}
                className="boro-input" 
            />
            <br/>
            <input 
                type="password" 
                placeholder="Gopon Code" 
                value={password} 
                onChange={e => setPassword(e.target.value)} 
                className="boro-input"
            />
            <br/>
            <button type="submit" className="boro-button">Dhukun</button>
            <button type="button" onClick={() => navigate('/register')} className="boro-button">Natun?</button>
        </form>
    );
}

export default Login;
