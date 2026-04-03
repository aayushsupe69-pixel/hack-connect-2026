import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { UserPlus, Users, GraduationCap, Phone, Mail, User, CheckCircle, AlertCircle, Loader } from 'lucide-react';

const API_URL = 'http://aeb260614d9e648ea9f1a9da58079057-1086654239.us-east-1.elb.amazonaws.com';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    college: '',
  });
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const fetchUsers = async () => {
    setFetching(true);
    try {
      const response = await axios.get(`${API_URL}/users`);
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      await axios.post(`${API_URL}/register`, formData);
      setMessage({ type: 'success', text: 'Registration successful! Welcome to the hackathon.' });
      setFormData({ name: '', email: '', phone: '', college: '' });
      fetchUsers();
    } catch (error) {
      const errorMsg = error.response?.data?.detail || 'Registration failed. Please try again.';
      setMessage({ type: 'error', text: errorMsg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container min-h-screen py-12">
      <header className="text-center mb-16 animate-fade-in">
        <h1 className="text-5xl mb-4 bg-gradient-to-r from-indigo-400 to-pink-500 bg-clip-text text-transparent">
          HackConnect 2026
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          The future of innovation starts here. Register now to join the most ambitious hackathon of the year.
        </p>
      </header>

      <div className="grid lg:grid-cols-2 gap-12 items-start">
        {/* Registration Form */}
        <div className="glass-card p-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center gap-3 mb-8">
            <div className="p-3 bg-indigo-500/20 rounded-xl">
              <UserPlus className="text-indigo-400 w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold">Register Now</h2>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="space-y-6">
              <div>
                <label className="input-label flex items-center gap-2">
                  <User size={16} /> Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="John Doe"
                  required
                />
              </div>

              <div>
                <label className="input-label flex items-center gap-2">
                  <Mail size={16} /> Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="input-label flex items-center gap-2">
                    <Phone size={16} /> Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="1234567890"
                    required
                  />
                </div>
                <div>
                  <label className="input-label flex items-center gap-2">
                    <GraduationCap size={16} /> College
                  </label>
                  <input
                    type="text"
                    name="college"
                    value={formData.college}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="University X"
                    required
                  />
                </div>
              </div>

              {message.text && (
                <div className={`p-4 rounded-xl flex items-center gap-3 ${
                  message.type === 'success' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'
                }`}>
                  {message.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
                  <span className="text-sm font-medium">{message.text}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary w-full py-4 text-lg"
              >
                {loading ? <Loader className="animate-spin" /> : 'Complete Registration'}
              </button>
            </div>
          </form>
        </div>

        {/* Registered Users List */}
        <div className="glass-card p-8 animate-fade-in overflow-hidden" style={{ animationDelay: '0.4s' }}>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-pink-500/20 rounded-xl">
                <Users className="text-pink-400 w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold">Participants</h2>
            </div>
            <span className="bg-slate-700/50 px-4 py-1 rounded-full text-sm font-semibold border border-slate-600">
              {users.length} Total
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border/50">
                  <th className="pb-4 pt-0 font-semibold text-sm text-text-muted">User</th>
                  <th className="pb-4 pt-0 font-semibold text-sm text-text-muted">College</th>
                  <th className="pb-4 pt-0 font-semibold text-sm text-text-muted">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/30">
                {users.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="py-12 text-center text-text-muted italic">
                      No participants registered yet.
                    </td>
                  </tr>
                ) : (
                  users.map((user) => (
                    <tr key={user.id} className="group hover:bg-white/5 transition-colors">
                      <td className="py-4">
                        <div>
                          <div className="font-medium">{user.name}</div>
                          <div className="text-xs text-text-muted">{user.email}</div>
                        </div>
                      </td>
                      <td className="py-4 text-sm text-text-muted">{user.college}</td>
                      <td className="py-4">
                        <span className="bg-green-500/10 text-green-400 px-3 py-1 rounded-full text-xs font-semibold border border-green-500/20">
                          Active
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          
          {fetching && (
            <div className="flex justify-center mt-6">
              <Loader className="animate-spin text-primary" size={24} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
