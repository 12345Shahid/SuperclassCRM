import { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

function Register() {
    const [formData, setFormData] = useState({
        username: '', password: '', bhasha: 'English', gopon_kotha: ''
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value});
    };

    const handleNibondhon = async (e) => {
        e.preventDefault();
        try {
            await api.post('auth/register/', formData);
            alert('Hoyechhe! Ekhon dhukun.');
            navigate('/login');
        } catch (error) {
            alert('Kichu ekta somossa!');
        }
    };

    return (
        <form onSubmit={handleNibondhon} className="kharap-container" style={{background: 'cyan'}}>
            <h2>Notun Khata</h2>
            <input name="username" placeholder="Naam" onChange={handleChange} className="boro-input"/>
            <br/>
            <input name="password" type="password" placeholder="Pass-code" onChange={handleChange} className="boro-input"/>
            <br/>
            <input name="bhasha" placeholder="Bhasha" onChange={handleChange} className="boro-input"/>
            <br/>
            <textarea name="gopon_kotha" placeholder="Gopon Kotha" onChange={handleChange} className="boro-input"></textarea>
            <br/>
            <button type="submit" className="boro-button">Joma Din</button>
        </form>
    );
}

export default Register;
