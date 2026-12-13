import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api_fetch_auth } from '../services/api';
import MsgPopup from '../components/MsgPopup';

const LoginPage = () => {

    const [user, set_user] = useState({
        username:"",
        password:""
    });
    const navigate = useNavigate();
    const [error, set_error] = useState<string | null>(null);
    const [msg, set_msg] = useState<string | null>(null);
    
    const handle_register = async () => {
        set_error(null);
        set_msg(null);

        try{
            const response = await api_fetch_auth('/users', user);
            const data = await response.json();
            if (!response.ok){
                set_error(data.error || "kayit olusturulamadi");
                return;
            }
            set_msg("kayit basarili");
        }
        catch(err:any){
            set_error("sunucuya baglanilamadi")
        }
    }

    const handle_login = async () => {
        set_error(null);
        set_msg(null);
        try{
            const response = await api_fetch_auth('/login', user);

            const data = await response.json();

            if (!response.ok) {
                set_error(data.error || "giris yapilamadi");
                return;
            }
            localStorage.setItem('token', data.token);
            navigate('/tasks');
        }
        catch (err:any){
            set_error("sunucuya baglanilamadi")
        }
    }

    return (
        <div>
            <h1>Kayit Ol veya Giris Yap</h1>

            <input type="text" 
            placeholder="kullanici adi" 
            value={user.username} 
            onChange={(e) => set_user({
                ...user,
                username: e.target.value
            })} /><br />

            <input type="password" 
            placeholder="sifre" 
            value={user.password} 
            onChange={(e) => set_user({
                ...user,
                password:e.target.value})} /><br />

            <button onClick={handle_register}>kayit</button> <br />
            <button onClick={handle_login}>giris</button>
            {error && 
                <MsgPopup 
                    msg = {error}
                    onClose = {() => set_error(null)} />
            }
            {msg && 
                <MsgPopup 
                    msg = {msg}
                    onClose = {() => set_msg(null)} />
            }
        </div>
    )
}

export default LoginPage;