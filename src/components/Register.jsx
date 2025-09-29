import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';
const Register = () => {

    const [userName , setUserName] = useState('');
    const [password , setPassword] = useState('');
    const [email , setEmail] = useState('');
    const [confirmPassword , setConfirmPassword] = useState('');
    const [error , setError] = useState('');
    const [loading , setLoading] = useState(false); 
    const navigate = useNavigate(); // 用于注册成功后跳转

    const handlesubmit = async (e) =>{
        e.preventDefault();
        setError('');
        setLoading(true);   
        try {
            if(userName === '' || password === '' || email === '' || confirmPassword === ''){
                throw new Error('所有字段均为必填项');
            }
            if(password !== confirmPassword){
                throw new Error('密码和确认密码不匹配');
            }
            const response = await fetch('https://localhost:8080/api/register', {
                method: 'POST',
                headers: {  
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({userName, password, email}),
            });
            const data = await response.json(); // 解析 JSON 响应
            if(data.success){  // 假设后端返回 { success: true } 表示注册成功 根据返回结果进行处理
                alert('注册成功！请登录。');
                // 可以跳转到登录页：window.location.href = '/login';
                navigate("/login");
            } else {
                setError(data.message);
            }
            setUserName('');
            setPassword('');
            setEmail('');
            setConfirmPassword('');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="login-container">
            <form className="login-form" onSubmit={handlesubmit}>
            <h2>注册</h2>
            {error && <p className="error">{error}</p>}
            <div className="form-group">
                <label htmlFor="userName">用户名</label>  
                <input
                    type="text"
                    id="userName"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    required
                    placeholder="请输入用户名"
                />
            </div>
            <div className="form-group">
                <label htmlFor="email">邮箱</label>  
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="请输入邮箱"
                />
            </div>
            <div className="form-group">
                <label htmlFor="password">密码</label>
                <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    placeholder="请输入密码"
                />
            </div>
            <div className="form-group">
                <label htmlFor="confirmPassword">确认密码</label>
                <input
                    type="password" 
                    id="confirmPassword"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    placeholder="请再次输入密码"
                />
            </div>
            <button type="submit" disabled={loading}>
                {loading ? '注册中...' : '注册'}
            </button>
            <div className="login-link">
                已有账号？<button type="button" onClick={() => navigate('/login')} className="link-btn">立即登录</button>
            </div>
            </form>
        </div>
    );
}

export default Register;