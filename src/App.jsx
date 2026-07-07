import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf, Sprout, TrendingUp, Droplets, FlaskConical, Map, BarChart3, RotateCw, ArrowRight, Save, History, Database, Wind, Info, ChevronRight, LayoutDashboard, Microscope, CheckCircle2, AlertCircle, Trash2 } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import toast, { Toaster } from 'react-hot-toast';
import { predictYield, CROP_PROFILES, suggestBestCrop } from './lib/engine';
import { supabase } from './lib/supabase';

// Shared Components
const Navbar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const isActive = (path) => location.pathname === path;
  
    return (
      <nav style={{ padding: '20px 6%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 100 }} className="glass-nav">
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
          <div style={{ background: 'var(--primary)', padding: '8px', borderRadius: '12px', boxShadow: '0 0 20px var(--primary-glow)' }}>
            <Leaf color="white" size={24} />
          </div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 700 }} className="text-gradient">HarvestAI</h2>
        </Link>
        <div style={{ display: 'flex', gap: '24px' }}>
          {[
            { name: 'Home', path: '/', icon: <Sprout size={16} /> },
            { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={16} /> },
            { name: 'Predictor', path: '/predict', icon: <Microscope size={16} /> },
            { name: 'History', path: '/history', icon: <History size={16} /> }
          ].map(item => (
            <Link 
              key={item.name} 
              to={item.path} 
              style={{ 
                color: isActive(item.path) ? 'white' : 'var(--text-muted)', 
                textDecoration: 'none', 
                fontWeight: 600, 
                fontSize: '0.85rem',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }} 
              className="nav-link"
            >
              {item.icon} {item.name}
            </Link>
          ))}
        </div>
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
          className="btn-primary" 
          style={{ padding: '10px 20px', fontSize: '0.85rem' }} 
          onClick={() => navigate('/connect')}
        >
          Connect Farm <Database size={16} />
        </motion.button>
      </nav>
    );
  };

const Footer = () => (
  <footer style={{ padding: '60px 6%', borderTop: '1px solid var(--card-border)', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
    <p>© 2026 HarvestAI Precision Systems. Global Agricultural Intelligence Grid.</p>
  </footer>
);

// Page Components
const HomePage = () => {
    const navigate = useNavigate();
    return (
        <section style={{ padding: '100px 0 60px', textAlign: 'center' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="badge" style={{ marginBottom: '24px', color: 'var(--primary)', borderColor: 'var(--primary)' }}>PRECISION FARMING ENGINE v4.2</span>
            <h1 style={{ fontSize: '4.2rem', marginBottom: '24px', maxWidth: '900px', margin: '0 auto 24px', lineHeight: 1.1 }}>
              Intelligence that <span className="text-gradient">Predicts</span> Your Success.
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '650px', margin: '0 auto 40px' }}>
              Upload your soil data and let our neural networks optimize your harvest yields in real-time. Better data, better crops.
            </p>
            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
              <button className="btn-primary" style={{ padding: '14px 32px' }} onClick={() => navigate('/predict')}>
                Start Optimization <ArrowRight size={20} />
              </button>
              <button className="btn-secondary" style={{ padding: '14px 32px' }} onClick={() => navigate('/dashboard')}>Analytics Hub</button>
            </div>
          </motion.div>
        </section>
    );
}

const ConnectPage = ({ history, loading }) => {
    const latestRecord = history[0] || null;

    return (
        <div style={{ padding: '80px 0', maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '32px' }}>
                <motion.div 
                   initial={{ opacity: 0, x: -20 }} 
                   animate={{ opacity: 1, x: 0 }} 
                   className="glass-card" 
                   style={{ padding: '48px 32px' }}
                >
                    <div style={{ background: 'rgba(34, 211, 238, 0.1)', padding: '16px', borderRadius: '16px', width: '56px', height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                        <Database color="#22d3ee" size={24} />
                    </div>
                    <h1 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '12px' }}>Cloud Authentication</h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '32px' }}>Establish a secure link with the National Agri-Grid.</p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div style={{ textAlign: 'left' }}>
                            <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '8px', marginLeft: '4px' }}>FARMER IDENTIFICATION</label>
                            <input className="input-field" placeholder="PM-Kisan ID / Aadhaar Number" defaultValue="PMK-912837" />
                        </div>
                        <div style={{ textAlign: 'left' }}>
                            <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '8px', marginLeft: '4px' }}>CLOUD ACCESS KEY</label>
                            <input className="input-field" type="password" placeholder="••••••••••••" defaultValue="AGRI-CHAIN-SECURE" />
                        </div>
                        <button className="btn-primary" style={{ height: '52px', justifyContent: 'center' }} onClick={() => toast.success('Sync Successfully Established')}>
                            <CheckCircle2 size={18} /> Authenticate & Sync
                        </button>
                    </div>
                </motion.div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    <motion.div 
                        initial={{ opacity: 0, x: 20 }} 
                        animate={{ opacity: 1, x: 0 }} 
                        className="glass-card" 
                        style={{ padding: '32px' }}
                    >
                        <h3 style={{ fontSize: '0.9rem', color: 'var(--primary)', fontWeight: 700, marginBottom: '20px' }}>LATEST SYNC SNAPSHOT</h3>
                        {latestRecord ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '12px', borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>CROP</span>
                                    <span style={{ fontWeight: 700 }}>{latestRecord.crop.toUpperCase()}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '12px', borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>PROJECTED REVENUE</span>
                                    <span style={{ fontWeight: 800, color: 'var(--accent)' }}>₹{Number(latestRecord.market_value || 0).toLocaleString('en-IN')}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>SOIL N-P-K</span>
                                    <span style={{ fontWeight: 700 }}>{latestRecord.n}/{latestRecord.p}/{latestRecord.k}</span>
                                </div>
                            </div>
                        ) : (
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>No recent data found. Start a new soil scan from the Predictor.</p>
                        )}
                    </motion.div>

                    <div className="glass-card" style={{ padding: '32px', background: 'rgba(34, 211, 238, 0.02)' }}>
                        <h3 style={{ fontSize: '0.75rem', fontWeight: 800, opacity: 0.6, marginBottom: '16px' }}>NETWORK INTEGRITY</h3>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                             <div className="animate-float" style={{ width: '8px', height: '8px', background: '#22d3ee', borderRadius: '50%' }}></div>
                             <span style={{ fontSize: '0.8rem' }}>Agri-Ledger: {history.length} Nodes Synced</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const DashboardPage = ({ history, onRefresh, loading }) => {
    // Calculate live aggregates from synchronized history
    const totalYield = history.reduce((sum, h) => sum + Number(h.predicted_yield || h.yield || 0), 0);
    const avgScore = history.length > 0 
        ? (history.reduce((sum, h) => sum + Number(h.score || 0), 0) / history.length).toFixed(1) 
        : 0;
    const totalRev = history.reduce((sum, h) => {
        let mVal = Number(h.market_value || 0);
        // Fallback for legacy records without stored price
        if (mVal <= 0) {
            const cropSlug = h.crop.split(' ')[0].toLowerCase().replace('/', '');
            const profile = CROP_PROFILES[cropSlug] || Object.values(CROP_PROFILES).find(p => h.crop.toUpperCase().includes(p.name.split(' ')[0].toUpperCase()));
            if (profile) mVal = Math.round((Number(h.predicted_yield || h.yield || 0) / 100) * (profile.msp || 2000));
        }
        return sum + mVal;
    }, 0);

    // Prepare trend data from history (last 8 records) with localized Month formatting
    const trendData = history.slice(0, 8).reverse().map((h) => {
        const d = new Date(h.created_at || h.date);
        let mVal = Number(h.market_value || 0);
        if (mVal <= 0) {
            const cropSlug = h.crop.split(' ')[0].toLowerCase().replace('/', '');
            const profile = CROP_PROFILES[cropSlug] || Object.values(CROP_PROFILES).find(p => h.crop.toUpperCase().includes(p.name.split(' ')[0].toUpperCase()));
            if (profile) mVal = Math.round((Number(h.predicted_yield || h.yield || 0) / 100) * (profile.msp || 2000));
        }
        return {
            month: d.toLocaleString('en-IN', { month: 'short' }),
            monthFull: d.toLocaleString('en-IN', { month: 'long', year: 'numeric' }),
            yield: Number(h.predicted_yield || h.yield || 0),
            revenue: mVal,
            crop: h.crop.toUpperCase()
        };
    });

    return (
        <div style={{ padding: '60px 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
                <h2 style={{ fontSize: '2rem' }} className="text-gradient">Live Predicted Intelligence</h2>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onRefresh} 
                  disabled={loading}
                  className="badge" 
                  style={{ 
                    color: 'var(--primary)', 
                    borderColor: 'var(--primary)', 
                    background: 'rgba(16, 185, 129, 0.05)', 
                    cursor: 'pointer', 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '8px',
                    position: 'relative',
                    zIndex: 10,
                    outline: 'none'
                  }}
                >
                  {loading && <RotateCw className="animate-spin" size={14} />}
                  SYSTEM STATUS: {loading ? 'SYNCING...' : 'LIVE SYNC'}
                </motion.button>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '48px' }}>
                {[
                    { t: 'Aggregate Yield', v: `${totalYield.toLocaleString()} kg`, i: <TrendingUp color="#10b981" /> },
                    { t: 'Avg. Field Score', v: `${avgScore}%`, i: <Microscope color="#f59e0b" /> },
                    { t: 'Projected Revenue', v: `₹${totalRev.toLocaleString('en-IN')}`, i: <Database color="#22d3ee" /> },
                    { t: 'Records Archived', v: history.length, i: <History color="#8b5cf6" /> },
                ].map((c, i) => (
                    <div key={i} className="glass-card" style={{ padding: '24px' }}>
                        <div style={{ marginBottom: '12px' }}>{c.i}</div>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{c.t}</p>
                        <p style={{ fontSize: '1.4rem', fontWeight: 700 }}>{c.v}</p>
                    </div>
                ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '32px' }}>
                <div className="glass-card" style={{ padding: '32px', height: '420px' }}>
                    <h3 style={{ marginBottom: '24px', fontSize: '1.1rem' }}>Historical Yield Performance (Cloud Sync)</h3>
                    <ResponsiveContainer width="100%" height="80%">
                        <AreaChart data={trendData.length > 0 ? trendData : [{ idx: 1, yield: 0 }]}>
                            <defs>
                                <linearGradient id="colorYieldLive" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                            <XAxis 
                                dataKey="month" 
                                stroke="var(--text-muted)" 
                                fontSize={11} 
                                tickLine={false} 
                                axisLine={false}
                                dy={10} 
                            />
                            <YAxis stroke="var(--text-muted)" fontSize={11} tickLine={false} axisLine={false} />
                            <Tooltip 
                                contentStyle={{ background: '#0a0a0a', border: '1px solid var(--card-border)', borderRadius: '12px', fontSize: '0.8rem' }}
                                labelFormatter={(label, data) => data[0]?.payload?.monthFull || label}
                                formatter={(value, name, props) => {
                                   if (name === "yield") return [`${value} kg/ha`, "Yield Output"];
                                   if (name === "revenue") return [`₹${value.toLocaleString('en-IN')}`, "Revenue Forecast"];
                                   return [value, name];
                                }}
                            />
                            <Area type="monotone" dataKey="yield" stroke="var(--primary)" fillOpacity={0.2} fill="url(#colorYieldLive)" strokeWidth={3} />
                            <Area type="monotone" dataKey="revenue" stroke="#22d3ee" fill="rgba(34, 211, 238, 0.05)" strokeWidth={2} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                <div className="glass-card" style={{ padding: '32px' }}>
                    <h3 style={{ marginBottom: '24px', fontSize: '1.1rem' }}>Recent Field Activity</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {history.slice(0, 4).map((h, i) => (
                            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '16px', borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                                <div>
                                    <p style={{ fontSize: '0.85rem', fontWeight: 700 }}>{h.crop.toUpperCase()}</p>
                                    <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{new Date(h.created_at || h.date).toLocaleDateString()}</p>
                                </div>
                                <p style={{ fontSize: '0.9rem', color: 'var(--primary)', fontWeight: 800 }}>+{h.predicted_yield || h.yield}kg</p>
                            </div>
                        ))}
                        {history.length === 0 && <p style={{ textAlign: 'center', color: 'var(--text-muted)', paddingTop: '40px' }}>No field activity synced.</p>}
                    </div>
                </div>
            </div>
        </div>
    );
};

const PredictorPage = ({ measurements, setMeasurements, selectedCrop, setSelectedCrop, onPredict, prediction, recommendation, loading, onOpenSaveModal, onFetchClimate }) => {
    return (
        <div style={{ padding: '60px 0' }}>
            <h2 style={{ fontSize: '2.2rem', marginBottom: '8px' }} className="text-gradient">Precision Optimizer</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>Neural-link field analysis and harvest optimization.</p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '32px', alignItems: 'start' }}>
                <div className="glass-card" style={{ padding: '32px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                        <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><FlaskConical color="var(--primary)" /> Field Analysis</h3>
                        <button onClick={onFetchClimate} className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.75rem', color: 'var(--primary)', borderColor: 'var(--primary)' }}>
                            <Wind size={14} /> Sync Live Data
                        </button>
                    </div>
                    <div style={{ marginBottom: '24px' }}>
                        <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '10px', color: 'var(--text-muted)' }}>Target Crop Profile</label>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                            {Object.entries(CROP_PROFILES).map(([id, p]) => (
                                <button key={id} onClick={() => setSelectedCrop(id)} className={selectedCrop === id ? 'btn-primary' : 'btn-secondary'} style={{ padding: '10px', fontSize: '0.8rem' }}>{p.name}</button>
                            ))}
                        </div>
                    </div>
                    <div style={{ marginBottom: '24px', padding: '16px', background: 'rgba(255,255,255,0.02)', borderRadius: '16px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                            <p style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--primary)' }}>IDEAL TARGET (INDIAN REGIONAL)</p>
                            <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>*Based on ICAR benchmarks</span>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
                            {['N', 'P', 'K', 'pH'].map(f => (
                                <div key={f}>
                                    <p style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}>{f}</p>
                                    <p style={{ fontSize: '0.85rem', fontWeight: 700 }}>{CROP_PROFILES[selectedCrop].ideal[f]}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                        {['N', 'P', 'K', 'pH', 'temp', 'humidity', 'rainfall'].map(f => (
                            <div key={f} style={{ gridColumn: f === 'rainfall' ? 'span 2' : 'span 1' }}>
                                <label style={{ display: 'block', fontSize: '0.75rem', marginBottom: '6px', color: 'var(--text-muted)' }}>{f.toUpperCase()}</label>
                                <input 
                                    className="input-field" 
                                    type="text" 
                                    inputMode="numeric"
                                    value={measurements[f]} 
                                    onChange={(e) => {
                                        const val = e.target.value;
                                        // Allow numbers, dots and empty strings
                                        if (val === "" || /^[0-9.]*$/.test(val)) {
                                            setMeasurements(prev => ({ ...prev, [f]: val }));
                                        }
                                    }} 
                                />
                            </div>
                        ))}
                    </div>
                    <button className="btn-primary" style={{ width: '100%', height: '52px', justifyContent: 'center' }} onClick={onPredict} disabled={loading}>
                        {loading ? <RotateCw className="animate-spin" /> : 'Run Prediction Scan'}
                    </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                    {!prediction ? (
                        <div className="glass-card" style={{ padding: '80px', textAlign: 'center', borderStyle: 'dashed', color: 'var(--text-muted)' }}>
                            <Database size={40} style={{ opacity: 0.2, marginBottom: '20px' }} />
                            <p>Enter field parameters to analyze system response.</p>
                        </div>
                    ) : (
                        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}>
                            <div className="glass-card" style={{ padding: '32px', marginBottom: '24px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
                                    <h3 style={{ fontSize: '1.2rem' }}>Yield Projection</h3>
                                    <button className="btn-secondary" style={{ padding: '8px 16px', fontSize: '0.75rem' }} onClick={onOpenSaveModal}><Save size={14} /> Commit to Ledger</button>
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
                                    <div>
                                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                                            <span style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--primary)' }}>{prediction.yield}</span>
                                            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>kg/ha</span>
                                        </div>
                                        <div style={{ marginTop: '20px' }}>
                                            <p style={{ fontSize: '0.8rem', fontWeight: 600, marginBottom: '8px' }}>Efficiency Score: {prediction.score}%</p>
                                            <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px' }}>
                                                <div style={{ width: `${prediction.score}%`, height: '100%', background: 'var(--primary)', borderRadius: '10px' }} />
                                            </div>
                                        </div>
                                        <div style={{ marginTop: '20px', padding: '16px', background: 'rgba(16, 185, 129, 0.05)', borderRadius: '14px', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                                           <p style={{ fontSize: '0.7rem', color: 'var(--primary)', fontWeight: 700, letterSpacing: '0.5px' }}>ESTIMATED MARKET VALUE</p>
                                           <p style={{ fontSize: '1.4rem', fontWeight: 800, color: 'white', marginTop: '4px' }}>₹{Number(prediction.market_value).toLocaleString('en-IN')}</p>
                                           <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '4px' }}>Based on MSP/FRP Industry Benchmarks</p>
                                        </div>
                                        {recommendation && recommendation.id !== selectedCrop && (
                                            <div style={{ marginTop: '24px', padding: '16px', background: 'rgba(245, 158, 11, 0.05)', border: '1px solid var(--warning)', borderRadius: '16px' }}>
                                                <p style={{ fontSize: '0.7rem', color: 'var(--warning)', fontWeight: 800 }}>AI OPTIMIZATION TIP</p>
                                                <p style={{ fontSize: '0.8rem', marginTop: '4px' }}>Planting {recommendation.name} could yield {(recommendation.score - prediction.score).toFixed(1)}% better gains.</p>
                                            </div>
                                        )}
                                    </div>
                                    <div style={{ height: '160px' }}>
                                        <ResponsiveContainer width="100%" height="100%">
                                            <BarChart data={[{ n: 'N', v: measurements.N }, { n: 'P', v: measurements.P }, { n: 'K', v: measurements.K }]}>
                                                <XAxis dataKey="n" stroke="#333" fontSize={10} />
                                                <Bar dataKey="v" fill="var(--primary)" radius={[4, 4, 0, 0]} barSize={20} />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    </div>
                                </div>
                            </div>
                            <div className="glass-card" style={{ padding: '32px' }}>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '20px' }}>Optimization Advice</h3>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                    {prediction.recommendations.length > 0 ? (
                                        prediction.recommendations.map((r, i) => (
                                            <div key={i} style={{ padding: '14px', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', borderLeft: `4px solid var(${r.urgency === 'High' ? '--error' : '--warning'})` }}>
                                                <p style={{ fontSize: '0.85rem', fontWeight: 600 }}>{r.advice}</p>
                                            </div>
                                        ))
                                    ) : (
                                        <div style={{ padding: '14px', background: 'rgba(16, 185, 129, 0.05)', borderRadius: '12px', color: 'var(--primary)', fontSize: '0.85rem' }}>
                                            <CheckCircle2 size={16} /> All nutrients within optimal growth boundaries.
                                        </div>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    )}
                </div>
            </div>
        </div>
    )
}

const HistoryPage = ({ history, onClear, onDelete }) => {
    const [confirming, setConfirming] = useState(false);

    return (
        <div style={{ padding: '60px 0' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
              <h2 style={{ fontSize: '2.2rem' }} className="text-gradient">Historical Records</h2>
              {history.length > 0 && (
                <button 
                  className="btn-secondary" 
                  style={{ color: 'var(--error)', borderColor: 'var(--error)', padding: '8px 16px', fontSize: '0.8rem' }}
                  onClick={() => setConfirming(true)}
                >
                  Clear All History
                </button>
              )}
            </div>

            <AnimatePresence>
              {confirming && (
                <>
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setConfirming(false)} style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', zIndex: 1000 }} />
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="glass-card" style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '350px', zIndex: 1001, padding: '32px', textAlign: 'center' }}>
                    <AlertCircle size={40} color="var(--error)" style={{ margin: '0 auto 20px' }} />
                    <h3 style={{ marginBottom: '16px' }}>Permanently Clear All Records?</h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '24px' }}>This will delete all telemetry from both cloud and local state.</p>
                    <div style={{ display: 'flex', gap: '12px' }}>
                      <button className="btn-secondary" style={{ flex: 1 }} onClick={() => setConfirming(false)}>Cancel</button>
                      <button className="btn-primary" style={{ flex: 1, background: 'var(--error)' }} onClick={() => { onClear(); setConfirming(false); }}>Yes, Delete</button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>

            <div className="glass-card" style={{ padding: '32px', overflowX: 'auto' }}>
            {history.length > 0 ? (
                <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', color: 'var(--text-muted)', fontSize: '0.85rem', borderBottom: '1px solid var(--card-border)' }}>
                            <th style={{ padding: '16px' }}>Date</th>
                            <th style={{ padding: '16px' }}>Crop</th>
                            <th style={{ padding: '16px' }}>Soil Status</th>
                            <th style={{ padding: '16px' }}>Yield</th>
                            <th style={{ padding: '16px' }}>Revenue (₹)</th>
                            <th style={{ padding: '16px' }}>Score</th>
                            <th style={{ padding: '16px', textAlign: 'center' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {history.map((h, i) => (
                            <tr key={h.id || i} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                                <td style={{ padding: '16px', fontSize: '0.9rem' }}>{new Date(h.created_at || h.date).toLocaleDateString()}</td>
                                <td style={{ padding: '16px', fontWeight: 700 }}>{h.crop.toUpperCase()}</td>
                                <td style={{ padding: '16px', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                                    {h.n}/{h.p}/{h.k} • {h.temp}°C/{h.humidity}%
                                </td>
                                <td style={{ padding: '16px', color: 'var(--primary)', fontWeight: 700 }}>{h.predicted_yield || h.yield} kg/ha</td>
                                <td style={{ padding: '16px', fontWeight: 800 }}>₹{Number(h.market_value || 0).toLocaleString('en-IN')}</td>
                                <td style={{ padding: '16px', fontWeight: 600 }}>{h.score}%</td>
                                <td style={{ padding: '16px', textAlign: 'center' }}>
                                    <button 
                                        onClick={() => onDelete(h.id)}
                                        style={{ 
                                            background: 'none', 
                                            border: 'none', 
                                            color: 'rgba(239, 68, 68, 0.4)', 
                                            cursor: 'pointer',
                                            transition: 'color 0.2s'
                                        }}
                                        onMouseEnter={(e) => e.currentTarget.style.color = '#ef4444'}
                                        onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(239, 68, 68, 0.4)'}
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : (
                <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>No historical data archived yet.</div>
            )}
        </div>
    </div>
);
};

// App Root
export default function App() {
  const [selectedCrop, setSelectedCrop] = useState('maize');
  const [measurements, setMeasurements] = useState({ N: "80", P: "40", K: "40", pH: "6.5", temp: "25", humidity: "60", rainfall: "800" });
  const [prediction, setPrediction] = useState(null);
  const [recommendation, setRecommendation] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isConnectOpen, setIsConnectOpen] = useState(false);
  const [isSaveModalOpen, setIsSaveModalOpen] = useState(false);

  // FETCH CLOUD HISTORY ON LOAD
  useEffect(() => {
    fetchCloudHistory();
  }, []);

  const fetchCloudHistory = async () => {
    try {
      const { data, error } = await supabase.from('predictions').select('*').order('created_at', { ascending: false }).limit(40);
      if (error) throw error;
      if (data) setHistory(data);
    } catch (e) {
      console.error("Fetch Failure:", e);
      // Fallback already exists in local record keeping
    }
  };

  const handlePredict = () => {
    setLoading(true);
    // Sanitize input state into numbers for AI engine
    const sanitizedValues = Object.keys(measurements).reduce((acc, key) => {
        acc[key] = Number(measurements[key] || 0);
        return acc;
    }, {});

    setTimeout(() => {
      const res = predictYield(selectedCrop, sanitizedValues);
      setPrediction(res);
      setRecommendation(suggestBestCrop(sanitizedValues));
      setLoading(false);
      toast.success('AI Analysis Completed');
    }, 1000);
  };

  const handleClearHistory = async () => {
     try {
       setLoading(true);
       // Delete all rows in Supabase using GTE 0 filter
       const { error } = await supabase.from('predictions').delete().neq('crop', 'NOT_A_REAL_CROP');
       if (error) throw error;
       setHistory([]);
       toast.success('System Archive Cleared');
     } catch (e) {
       console.error("Wipe Failure:", e);
       toast.error('Local Backup Cleared Only');
       setHistory([]);
     } finally {
       setLoading(false);
     }
  };

  const handleDeleteRecord = async (id) => {
    if (!id) return;
    try {
      setLoading(true);
      const isUuid = typeof id === 'string' && id.includes('-');
      
      if (isUuid) {
        const { error } = await supabase.from('predictions').delete().eq('id', id);
        if (error) throw error;
        toast.success('Record Cleared From Ledger');
      } else {
        toast.success('Local Record Removed');
      }
      
      setHistory(prev => prev.filter(h => h.id !== id));
    } catch (e) {
      console.error("Delete Error:", e);
      toast.error('Sync Alert: ' + e.message);
      setHistory(prev => prev.filter(h => h.id !== id));
    } finally {
      setLoading(false);
    }
  };

  const handleFetchClimate = () => {
    setLoading(true);
    toast.loading('Scanning Indian Satellite Grid...', { id: 'sync' });
    
    // Attempt real browser geolocation
    navigator.geolocation.getCurrentPosition((pos) => {
      const isSummer = new Date().getMonth() > 2 && new Date().getMonth() < 7;
      setMeasurements(prev => ({ 
        ...prev, 
        temp: String(isSummer ? 34 : 26), 
        humidity: String(isSummer ? 45 : 68), 
        rainfall: String(isSummer ? 50 : 1200) 
      }));
      toast.success('Localized Indian Climate Merged', { id: 'sync' });
      setLoading(false);
    }, () => {
      setMeasurements(prev => ({ ...prev, temp: "28.5", humidity: "62", rainfall: "1150" }));
      toast.success('Regional Climate Default Loaded', { id: 'sync' });
      setLoading(false);
    });
  };

  const handleConfirmSave = async () => {
     if (!prediction) return;
     setLoading(true);
     try {
       const { error } = await supabase.from('predictions').insert([{ 
         crop: selectedCrop, 
         n: Number(measurements.N), 
         p: Number(measurements.P), 
         k: Number(measurements.K), 
         ph: Number(measurements.pH), 
         rainfall: Number(measurements.rainfall), 
         temp: Number(measurements.temp), 
         humidity: Number(measurements.humidity), 
         score: Number(prediction.score), 
         predicted_yield: Number(prediction.yield),
         market_value: Number(prediction.market_value)
       }]);
       
       if (error) {
         console.error("Supabase Error Object:", error);
         throw new Error(error.message);
       }

       toast.success('Archived Successfully');
       setIsSaveModalOpen(false);
       fetchCloudHistory(); // REFRESH LEDGER IMMEDIATELY
     } catch (e) {
       console.error("Link Failure Debug:", e);
       toast.error(`Sync Alert: ${e.message || 'Database Offline'}`, { duration: 4000 });
       // Fallback to local
       const newRecord = { 
          ...measurements, 
          id: Date.now(), 
          crop: selectedCrop, 
          score: prediction.score, 
          yield: prediction.yield, 
          market_value: prediction.market_value,
          date: new Date().toLocaleDateString() 
       };
       setHistory(prev => [newRecord, ...prev].slice(0, 40));
       setIsSaveModalOpen(false);
     } finally {
       setLoading(false);
     }
  };

  return (
    <Router>
      <div className="app-container">
        <Toaster position="top-right" gutter={8} />
        <div className="gradient-bg" />
        <Navbar />
        <main style={{ padding: '0 6% 100px', maxWidth: '1400px', margin: '0 auto', minHeight: '80vh' }}>
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/dashboard" element={<DashboardPage history={history} onRefresh={fetchCloudHistory} loading={loading} />} />
                <Route path="/predict" element={<PredictorPage 
                   measurements={measurements} setMeasurements={setMeasurements}
                   selectedCrop={selectedCrop} setSelectedCrop={setSelectedCrop}
                   onPredict={handlePredict} prediction={prediction} 
                   recommendation={recommendation} loading={loading} 
                   onOpenSaveModal={() => setIsSaveModalOpen(true)} onFetchClimate={handleFetchClimate}
                />} />
                <Route path="/history" element={<HistoryPage history={history} onClear={handleClearHistory} onDelete={handleDeleteRecord} />} />
                <Route path="/connect" element={<ConnectPage history={history} loading={loading} />} />
                <Route path="*" element={<HomePage />} />
            </Routes>
        </main>
        <Footer />

        {/* Universal Modals */}
        <AnimatePresence>
            {/* Commit to Ledger (Save) Modal */}
            {isSaveModalOpen && prediction && (
              <>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsSaveModalOpen(false)} style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)', zIndex: 1000 }} />
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="glass-card" style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '500px', zIndex: 1001, padding: '32px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                      <h2 className="text-gradient">Commit to Ledger</h2>
                      <button onClick={() => setIsSaveModalOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>✕</button>
                    </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div style={{ padding: '20px', background: 'rgba(16, 185, 129, 0.03)', border: '1px solid rgba(16, 185, 129, 0.1)', borderRadius: '16px' }}>
                               <p style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 700, marginBottom: '8px' }}>INDIAN MARKET SNAPSHOT</p>
                               <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Est. Revenue:</span>
                                  <span style={{ fontWeight: 800 }}>₹{Number(prediction.market_value).toLocaleString('en-IN')}</span>
                               </div>
                               <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Regional Quality:</span>
                                  <span style={{ fontWeight: 800 }}>Premium Grade</span>
                               </div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
                        <button className="btn-secondary" style={{ flex: 1 }} onClick={() => setIsSaveModalOpen(false)}>Discard</button>
                        <button className="btn-primary" style={{ flex: 2 }} onClick={handleConfirmSave} disabled={loading}>
                          {loading ? <RotateCw className="animate-spin" size={18} /> : 'Finalize & Archive'}
                        </button>
                    </div>
                    <p style={{ marginTop: '16px', fontSize: '0.75rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                      This action will post current field telemetry to the blockchain ledger.
                    </p>
                </motion.div>
              </>
            )}
        </AnimatePresence>

        <style>{`
          .glass-nav { background: rgba(7, 10, 9, 0.7); backdrop-filter: blur(25px); border-bottom: 1px solid rgba(255,255,255,0.05); }
          .nav-link:hover { color: white !important; }
          .animate-spin { animation: spin 0.8s linear infinite; }
          @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          input[type="number"]::-webkit-inner-spin-button { -webkit-appearance: none; }
        `}</style>
      </div>
    </Router>
  );
}
