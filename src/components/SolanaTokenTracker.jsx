import React, { useState, useEffect } from 'react';
import {
  Search,
  TrendingUp,
  Twitter,
  Plus,
  X,
  Zap,
  Activity,
  Sparkles,
  Heart,
  Eye,
  MessageCircle,
  Clock,
  Users,
  Share2
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area
} from 'recharts';

const SolanaTokenTracker = () => {
  const [tokens, setTokens] = useState([]);
  const [newToken, setNewToken] = useState({ name: '', address: '' });
  const [selectedToken, setSelectedToken] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('$Troll');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    loadTokens();

    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadTokens = () => {
    try {
      const stored = localStorage.getItem('solana-tokens');
      if (stored) {
        const loadedTokens = JSON.parse(stored);
        setTokens(loadedTokens);
        const trollToken = loadedTokens.find((t) => t.name === '$Troll');
        if (trollToken) {
          setSelectedToken(trollToken);
        }
        return;
      }
    } catch (error) {
      // fall through to create demo token
    }

    const demoToken = createDemoToken();
    const newTokens = [demoToken];
    try {
      localStorage.setItem('solana-tokens', JSON.stringify(newTokens));
    } catch (e) {
      console.error('Failed to persist demo token to localStorage', e);
    }
    setTokens(newTokens);
    setSelectedToken(demoToken);
  };

  const createDemoToken = () => {
    return {
      id: Date.now(),
      name: '$Troll',
      address: 'TroLL8kMxDvK3qPnEYWh6cZ9fQr2yXbN4pU7mSoLaNa',
      addedAt: new Date().toISOString(),
      mindshareData: generateMockMindshareData(),
      hourlyData: generateHourlyData(),
      totalPosts: 8432,
      postsPerHour: 127,
      totalLikes: 156789,
      totalViews: 2847612,
      totalReplies: 12456,
      totalRetweets: 34521,
      uniqueAuthors: 4821,
      weeklyGrowth: 34.7,
      sentiment: 78.3,
      marketCap: 45782000,
      volume24h: 8920000
    };
  };

  const generateMockMindshareData = () => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return days.map((day) => ({
      day,
      posts: Math.floor(Math.random() * 1500) + 800,
      likes: Math.floor(Math.random() * 25000) + 15000,
      views: Math.floor(Math.random() * 500000) + 300000
    }));
  };

  const generateHourlyData = () => {
    const hours = Array.from({ length: 24 }, (_, i) => i);
    return hours.map((hour) => ({
      hour: `${hour}:00`,
      posts: Math.floor(Math.random() * 200) + 50
    }));
  };

  const saveTokens = (updatedTokens) => {
    try {
      localStorage.setItem('solana-tokens', JSON.stringify(updatedTokens));
      setTokens(updatedTokens);
    } catch (error) {
      console.error('Failed to save tokens to localStorage:', error);
    }
  };

  const addToken = () => {
    if (!newToken.name || !newToken.address) return;

    const token = {
      id: Date.now(),
      name: newToken.name,
      address: newToken.address,
      addedAt: new Date().toISOString(),
      mindshareData: generateMockMindshareData(),
      hourlyData: generateHourlyData(),
      totalPosts: Math.floor(Math.random() * 5000) + 500,
      postsPerHour: Math.floor(Math.random() * 150) + 20,
      totalLikes: Math.floor(Math.random() * 100000) + 10000,
      totalViews: Math.floor(Math.random() * 2000000) + 500000,
      totalReplies: Math.floor(Math.random() * 10000) + 1000,
      totalRetweets: Math.floor(Math.random() * 30000) + 5000,
      uniqueAuthors: Math.floor(Math.random() * 3000) + 500,
      weeklyGrowth: (Math.random() * 40 - 10).toFixed(1),
      sentiment: (Math.random() * 30 + 60).toFixed(1),
      marketCap: (Math.random() * 100000000).toFixed(0),
      volume24h: (Math.random() * 10000000).toFixed(0)
    };

    const updated = [...tokens, token];
    saveTokens(updated);
    setNewToken({ name: '', address: '' });
    setShowAddForm(false);
  };

  const removeToken = (id) => {
    const updated = tokens.filter((t) => t.id !== id);
    saveTokens(updated);
    if (selectedToken?.id === id) {
      setSelectedToken(null);
    }
  };

  const refreshData = (tokenId) => {
    const updated = tokens.map((t) => {
      if (t.id === tokenId) {
        return {
          ...t,
          mindshareData: generateMockMindshareData(),
          hourlyData: generateHourlyData(),
          totalPosts: Math.floor(Math.random() * 5000) + 500,
          postsPerHour: Math.floor(Math.random() * 150) + 20,
          totalLikes: Math.floor(Math.random() * 100000) + 10000,
          totalViews: Math.floor(Math.random() * 2000000) + 500000,
          totalReplies: Math.floor(Math.random() * 10000) + 1000,
          totalRetweets: Math.floor(Math.random() * 30000) + 5000,
          uniqueAuthors: Math.floor(Math.random() * 3000) + 500,
          weeklyGrowth: (Math.random() * 40 - 10).toFixed(1),
          sentiment: (Math.random() * 30 + 60).toFixed(1)
        };
      }
      return t;
    });
    saveTokens(updated);
    if (selectedToken?.id === tokenId) {
      setSelectedToken(updated.find((t) => t.id === tokenId));
    }
  };

  const filteredTokens = tokens.filter(
    (t) =>
      t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-cyan-900/20"></div>

        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
            animation: 'gridMove 20s linear infinite'
          }}
        ></div>

        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 4 + 2 + 'px',
              height: Math.random() * 4 + 2 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              background: `radial-gradient(circle, ${i % 3 === 0 ? '#a78bfa' : i % 3 === 1 ? '#06b6d4' : '#14f195'}, transparent)`,
              animation: `float ${Math.random() * 10 + 10}s ease-in-out infinite`,
              animationDelay: Math.random() * 5 + 's'
            }}
          ></div>
        ))}

        <div
          className="absolute w-96 h-96 rounded-full pointer-events-none transition-all duration-300"
          style={{
            left: mousePos.x - 192,
            top: mousePos.y - 192,
            background: 'radial-gradient(circle, rgba(139, 92, 246, 0.15), transparent 70%)'
          }}
        ></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto p-6">
        <div className="mb-8 text-center relative">
          <div className="inline-block relative">
            <h1 className="text-5xl font-black mb-3 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
              SOLANA MINDSHARE TRACKER
            </h1>
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-lg blur opacity-30"></div>
          </div>
          <p className="text-lg text-cyan-300 font-semibold">
            <Zap className="inline mr-2" size={18} />
            Real-Time X Analytics for Solana Tokens
          </p>
        </div>

        <div className="mb-6 flex gap-4">
          <div className="flex-1 relative group">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-purple-400 z-10" size={20} />
            <input
              type="text"
              placeholder="Search tokens (e.g., $Troll)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-gradient-to-r from-purple-900/40 to-cyan-900/40 border-2 border-purple-500/30 rounded-xl focus:outline-none focus:border-purple-500 transition-all backdrop-blur-sm"
            />
          </div>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 rounded-xl font-bold flex items-center gap-2 transition-all transform hover:scale-105 shadow-lg shadow-green-500/50"
          >
            <Plus size={20} />
            ADD TOKEN
          </button>
        </div>

        {showAddForm && (
          <div className="mb-6 p-6 bg-gradient-to-br from-purple-900/40 via-black/40 to-cyan-900/40 border-2 border-purple-500/30 rounded-2xl backdrop-blur-md relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-cyan-500/5 animate-shimmer"></div>
            <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Add New Token</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
              <input
                type="text"
                placeholder="Token Name (e.g., $PUMP)"
                value={newToken.name}
                onChange={(e) => setNewToken({ ...newToken, name: e.target.value })}
                className="px-4 py-3 bg-black/50 border-2 border-purple-500/30 rounded-lg focus:outline-none focus:border-purple-500 transition-all"
              />
              <input
                type="text"
                placeholder="Contract Address"
                value={newToken.address}
                onChange={(e) => setNewToken({ ...newToken, address: e.target.value })}
                className="px-4 py-3 bg-black/50 border-2 border-cyan-500/30 rounded-lg focus:outline-none focus:border-cyan-500 transition-all"
              />
            </div>
            <div className="mt-4 flex gap-3 relative z-10">
              <button onClick={addToken} className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-lg font-bold transition-all transform hover:scale-105">
                Add Token
              </button>
              <button onClick={() => setShowAddForm(false)} className="px-6 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg font-bold transition-all">
                Cancel
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {filteredTokens.map((token) => (
            <div
              key={token.id}
              className="group p-5 bg-gradient-to-br from-purple-900/30 via-black/50 to-cyan-900/30 border-2 border-purple-500/20 rounded-xl hover:border-purple-500/60 transition-all cursor-pointer relative overflow-hidden backdrop-blur-sm transform hover:scale-105"
              onClick={() => setSelectedToken(token)}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-purple-500/10 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition-opacity animate-shimmer"></div>

              <div className="flex justify-between items-start mb-3 relative z-10">
                <div>
                  <h3 className="text-2xl font-black bg-gradient-to-r from-purple-300 to-cyan-300 bg-clip-text text-transparent mb-1">{token.name}</h3>
                  <p className="text-xs text-gray-400 font-mono truncate max-w-[200px]">{token.address}</p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeToken(token.id);
                  }}
                  className="text-red-400 hover:text-red-300 transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="space-y-2 relative z-10">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm flex items-center gap-1">
                    <Twitter size={14} /> Posts
                  </span>
                  <span className="font-bold text-white">{token.totalPosts.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm flex items-center gap-1">
                    <Clock size={14} /> Per Hour
                  </span>
                  <span className="font-bold text-green-400">{token.postsPerHour}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 text-sm flex items-center gap-1">
                    <Heart size={14} /> Likes
                  </span>
                  <span className="font-bold text-pink-400">{(token.totalLikes / 1000).toFixed(1)}K</span>
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  refreshData(token.id);
                }}
                className="mt-3 w-full py-2 bg-gradient-to-r from-purple-600/50 to-cyan-600/50 hover:from-purple-600 hover:to-cyan-600 rounded-lg text-sm font-bold transition-all relative z-10"
              >
                Refresh
              </button>
            </div>
          ))}
        </div>

        {selectedToken && (
          <div className="p-6 bg-gradient-to-br from-purple-900/40 via-black/60 to-cyan-900/40 border-2 border-purple-500/40 rounded-2xl backdrop-blur-md relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-cyan-500/5 animate-shimmer"></div>

            <div className="flex justify-between items-start mb-6 relative z-10">
              <div>
                <h2 className="text-4xl font-black mb-2 bg-gradient-to-r from-purple-300 via-pink-300 to-cyan-300 bg-clip-text text-transparent">{selectedToken.name}</h2>
                <p className="text-gray-400 font-mono text-sm mb-3">{selectedToken.address}</p>
                <div className="flex gap-3 flex-wrap">
                  <div className="px-3 py-1 bg-purple-500/20 border border-purple-500/40 rounded-lg text-sm">
                    <span className="text-purple-300">MCap: ${(selectedToken.marketCap / 1000000).toFixed(1)}M</span>
                  </div>
                  <div className="px-3 py-1 bg-cyan-500/20 border border-cyan-500/40 rounded-lg text-sm">
                    <span className="text-cyan-300">24h Vol: ${(selectedToken.volume24h / 1000000).toFixed(1)}M</span>
                  </div>
                  <div className="px-3 py-1 bg-green-500/20 border border-green-500/40 rounded-lg text-sm">
                    <span className="text-green-300">Growth: +{selectedToken.weeklyGrowth}%</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setSelectedToken(null)} className="text-gray-400 hover:text-white transition-colors">
                <X size={28} />
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 relative z-10">
              <div className="p-4 bg-gradient-to-br from-blue-600/20 to-blue-800/20 border border-blue-500/30 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Twitter className="text-blue-400" size={20} />
                  <p className="text-blue-300 text-sm font-semibold">Total Posts</p>
                </div>
                <p className="text-3xl font-black text-white">{selectedToken.totalPosts.toLocaleString()}</p>
              </div>

              <div className="p-4 bg-gradient-to-br from-pink-600/20 to-pink-800/20 border border-pink-500/30 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Heart className="text-pink-400" size={20} />
                  <p className="text-pink-300 text-sm font-semibold">Total Likes</p>
                </div>
                <p className="text-3xl font-black text-white">{selectedToken.totalLikes.toLocaleString()}</p>
              </div>

              <div className="p-4 bg-gradient-to-br from-purple-600/20 to-purple-800/20 border border-purple-500/30 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Eye className="text-purple-400" size={20} />
                  <p className="text-purple-300 text-sm font-semibold">Total Views</p>
                </div>
                <p className="text-3xl font-black text-white">{(selectedToken.totalViews / 1000000).toFixed(2)}M</p>
              </div>

              <div className="p-4 bg-gradient-to-br from-green-600/20 to-green-800/20 border border-green-500/30 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="text-green-400" size={20} />
                  <p className="text-green-300 text-sm font-semibold">Posts/Hour</p>
                </div>
                <p className="text-3xl font-black text-white">{selectedToken.postsPerHour}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6 relative z-10">
              <div className="bg-black/40 p-4 rounded-xl border border-purple-500/30">
                <h3 className="text-lg font-bold mb-3 text-purple-300">Weekly Posts Activity</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={selectedToken.mindshareData}>
                    <defs>
                      <linearGradient id="colorPosts" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                    <XAxis dataKey="day" stroke="#a78bfa" style={{ fontSize: '12px' }} />
                    <YAxis stroke="#a78bfa" style={{ fontSize: '12px' }} />
                    <Tooltip contentStyle={{ backgroundColor: '#000', border: '2px solid #8b5cf6', borderRadius: '8px', fontSize: '12px' }} />
                    <Area type="monotone" dataKey="posts" stroke="#8b5cf6" strokeWidth={2} fillOpacity={1} fill="url(#colorPosts)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-black/40 p-4 rounded-xl border border-pink-500/30">
                <h3 className="text-lg font-bold mb-3 text-pink-300">Weekly Likes Trend</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <LineChart data={selectedToken.mindshareData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                    <XAxis dataKey="day" stroke="#ec4899" style={{ fontSize: '12px' }} />
                    <YAxis stroke="#ec4899" style={{ fontSize: '12px' }} />
                    <Tooltip contentStyle={{ backgroundColor: '#000', border: '2px solid #ec4899', borderRadius: '8px', fontSize: '12px' }} />
                    <Line type="monotone" dataKey="likes" stroke="#ec4899" strokeWidth={3} dot={{ fill: '#ec4899', r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-black/40 p-4 rounded-xl border border-cyan-500/30">
                <h3 className="text-lg font-bold mb-3 text-cyan-300">24h Hourly Posts</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={selectedToken.hourlyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                    <XAxis dataKey="hour" stroke="#22d3ee" style={{ fontSize: '10px' }} interval={3} />
                    <YAxis stroke="#22d3ee" style={{ fontSize: '12px' }} />
                    <Tooltip contentStyle={{ backgroundColor: '#000', border: '2px solid #06b6d4', borderRadius: '8px', fontSize: '12px' }} />
                    <Bar dataKey="posts" fill="#06b6d4" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-black/40 p-4 rounded-xl border border-purple-500/30">
                <h3 className="text-lg font-bold mb-3 text-purple-300">Weekly Views Growth</h3>
                <ResponsiveContainer width="100%" height={220}>
                  <AreaChart data={selectedToken.mindshareData}>
                    <defs>
                      <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.6} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                    <XAxis dataKey="day" stroke="#a78bfa" style={{ fontSize: '12px' }} />
                    <YAxis stroke="#a78bfa" style={{ fontSize: '12px' }} />
                    <Tooltip contentStyle={{ backgroundColor: '#000', border: '2px solid #8b5cf6', borderRadius: '8px', fontSize: '12px' }} />
                    <Area type="monotone" dataKey="views" stroke="#06b6d4" strokeWidth={2} fillOpacity={1} fill="url(#colorViews)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6 relative z-10">
              <div className="bg-gradient-to-br from-yellow-900/20 to-orange-900/20 p-5 rounded-xl border-2 border-yellow-500/30">
                <h3 className="text-xl font-bold mb-4 text-yellow-300 flex items-center gap-2">
                  <Sparkles size={20} />
                  Top Influencers
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-black/40 rounded-lg border border-yellow-500/20">
                    <div>
                      <p className="font-bold text-white">@CryptoWhale</p>
                      <p className="text-xs text-gray-400">245K followers</p>
                    </div>
                    <div className="text-right">
                      <p className="text-yellow-400 font-bold">12 posts</p>
                      <p className="text-xs text-gray-400">High impact</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-black/40 rounded-lg border border-yellow-500/20">
                    <div>
                      <p className="font-bold text-white">@SolanaAlpha</p>
                      <p className="text-xs text-gray-400">189K followers</p>
                    </div>
                    <div className="text-right">
                      <p className="text-yellow-400 font-bold">8 posts</p>
                      <p className="text-xs text-gray-400">Medium impact</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-black/40 rounded-lg border border-yellow-500/20">
                    <div>
                      <p className="font-bold text-white">@DeFiKing</p>
                      <p className="text-xs text-gray-400">156K followers</p>
                    </div>
                    <div className="text-right">
                      <p className="text-yellow-400 font-bold">15 posts</p>
                      <p className="text-xs text-gray-400">Very high impact</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-indigo-900/20 to-blue-900/20 p-5 rounded-xl border-2 border-indigo-500/30">
                <h3 className="text-xl font-bold mb-4 text-indigo-300 flex items-center gap-2">
                  <TrendingUp size={20} />
                  Key Insights
                </h3>
                <div className="space-y-3">
                  <div className="p-3 bg-black/40 rounded-lg border border-indigo-500/20">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-green-400 mt-2"></div>
                      <div>
                        <p className="font-semibold text-green-400">Peak Activity</p>
                        <p className="text-sm text-gray-300">Highest engagement during 14:00-18:00 UTC</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-3 bg-black/40 rounded-lg border border-indigo-500/20">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-blue-400 mt-2"></div>
                      <div>
                        <p className="font-semibold text-blue-400">Trending Topics</p>
                        <p className="text-sm text-gray-300">#SolanaSummer, #DeFi, #Memecoin</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-3 bg-black/40 rounded-lg border border-indigo-500/20">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-purple-400 mt-2"></div>
                      <div>
                        <p className="font-semibold text-purple-400">Momentum</p>
                        <p className="text-sm text-gray-300">+127% increase in mentions vs. last week</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 border-2 border-blue-500/30 rounded-xl backdrop-blur-sm relative z-10">
              <div className="flex items-start gap-3">
                <Zap className="text-yellow-400 flex-shrink-0 mt-1" size={20} />
                <div>
                  <p className="font-bold text-blue-300 mb-1">Demo Mode Active</p>
                  <p className="text-sm text-gray-300">
                    This dashboard displays simulated data for demonstration. In production, this connects to X's API for real-time metrics,
                    Solana blockchain data for token verification, and advanced sentiment analysis algorithms to track genuine community engagement and mindshare.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SolanaTokenTracker;