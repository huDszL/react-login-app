import { useState } from 'react';
import './Login.css';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  console.log("Login function called");
//   const [email, setEmail] = useState('');
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate(); 
  const handleSubmit = async (e) => { 
    // 阻止表单默认提交行为
    e.preventDefault();
    // 重置错误信息
    setError('');
    // 设置加载状态
    setLoading(true);

    try {
      // Simulate an API call
      if (userName === '' || password === '') {
        throw new Error('用户名和密码不能为空');
      }
      const response = await fetch('https://localhost:8080/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ userName, password }),
      });
        //
        const data = await response.json();

      if (data.success) {
        localStorage.setItem('token', data.token); // 存储 token
        alert('登录成功！');
        // 可以跳转到首页：window.location.href = '/dashboard';
        navigate("/login");
        } else {
        setError(data.message);
        }
        // 重置表单
        setUserName('');
        setPassword('');
    } catch (err) {
      setError(err.message);
    }finally{
      setLoading(false);
    }
  }

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit} className="login-form">
        <h2>登录</h2>
        {error && <p className="error">{error}</p>}
        <div className="form-group">
        {/* htmlFor 关联lable和input 点击lable 会聚焦到input */}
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

        <button type="submit" disabled={loading}>
          {loading ? '登录中...' : '登录'}
        </button>
        <div className="login-link">
            没有账号？<button type="button" onClick={() => navigate('/register')} className="link-btn">立即注册</button>
        </div>
      </form>
    </div>
  );
}

export default Login;