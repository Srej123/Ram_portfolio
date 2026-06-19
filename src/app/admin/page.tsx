'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { LogOut, Users, MessageSquare, Eye, Clock, Loader2, Shield, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

interface Stats {
  totalVisitors: number;
  todayVisitors: number;
  messages: ContactMessage[];
}

export default function AdminPage() {
  const [token, setToken] = useState<string | null>(null);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [stats, setStats] = useState<Stats | null>(null);
  const [statsLoading, setStatsLoading] = useState(false);
  const { toast } = useToast();

  // Check for existing token on mount
  useEffect(() => {
    const savedToken = localStorage.getItem('admin_token');
    if (savedToken) {
      setToken(savedToken);
    }
  }, []);

  // Fetch stats when token is available
  const fetchStats = useCallback(async (authToken: string) => {
    setStatsLoading(true);
    try {
      const res = await fetch('/api/admin/stats', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      } else {
        // Token expired
        localStorage.removeItem('admin_token');
        setToken(null);
        toast({ title: 'Session Expired', description: 'Please log in again', variant: 'destructive' });
      }
    } catch {
      toast({ title: 'Error', description: 'Failed to fetch stats', variant: 'destructive' });
    } finally {
      setStatsLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    if (token) {
      fetchStats(token);
    }
  }, [token, fetchStats]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (res.ok && data.token) {
        localStorage.setItem('admin_token', data.token);
        setToken(data.token);
        toast({ title: 'Welcome!', description: 'Successfully logged in' });
      } else {
        toast({ title: 'Login Failed', description: data.error || 'Invalid credentials', variant: 'destructive' });
      }
    } catch {
      toast({ title: 'Error', description: 'Login request failed', variant: 'destructive' });
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    setToken(null);
    setStats(null);
    toast({ title: 'Logged Out', description: 'You have been logged out' });
  };

  const handleMarkRead = async (id: string) => {
    if (!token) return;
    try {
      const res = await fetch(`/api/admin/messages/${id}/read`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setStats((prev) =>
          prev
            ? {
                ...prev,
                messages: prev.messages.map((m) => (m.id === id ? { ...m, isRead: true } : m)),
              }
            : prev
        );
        toast({ title: 'Marked as read' });
      }
    } catch {
      toast({ title: 'Error', description: 'Failed to mark as read', variant: 'destructive' });
    }
  };

  // Login screen
  if (!token) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <Card className="glass-card border-white/10">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center mb-4">
                <Shield size={24} className="text-white" />
              </div>
              <CardTitle className="text-2xl text-white">Admin Login</CardTitle>
              <p className="text-gray-400 text-sm mt-1">Access the admin dashboard</p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Username</label>
                  <Input
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter username"
                    className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Password</label>
                  <Input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  disabled={loginLoading}
                  className="w-full bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white"
                >
                  {loginLoading ? <Loader2 size={18} className="animate-spin mr-2" /> : null}
                  Sign In
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  // Dashboard
  const unreadCount = stats?.messages.filter((m) => !m.isRead).length ?? 0;

  return (
    <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">Admin Dashboard</h1>
            <p className="text-gray-400 text-sm mt-1">Portfolio analytics & messages</p>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="border-white/10 text-gray-300 hover:text-white hover:bg-white/5"
          >
            <LogOut size={16} className="mr-2" />
            Logout
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <Card className="glass-card border-white/10">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-purple-500/10 text-purple-400">
                  <Users size={24} />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Total Visitors</p>
                  <p className="text-2xl font-bold text-white">{stats?.totalVisitors ?? '—'}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-white/10">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-400">
                  <Eye size={24} />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Today&apos;s Visitors</p>
                  <p className="text-2xl font-bold text-white">{stats?.todayVisitors ?? '—'}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card border-white/10">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-emerald-500/10 text-emerald-400">
                  <MessageSquare size={24} />
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Unread Messages</p>
                  <p className="text-2xl font-bold text-white">{unreadCount}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Messages Table */}
        <Card className="glass-card border-white/10">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <MessageSquare size={20} className="text-cyan-400" />
              Contact Messages
            </CardTitle>
          </CardHeader>
          <CardContent>
            {statsLoading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 size={24} className="animate-spin text-gray-400" />
              </div>
            ) : stats?.messages.length === 0 ? (
              <p className="text-gray-500 text-center py-12">No messages yet</p>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-white/10 hover:bg-transparent">
                      <TableHead className="text-gray-400">Name</TableHead>
                      <TableHead className="text-gray-400">Email</TableHead>
                      <TableHead className="text-gray-400">Subject</TableHead>
                      <TableHead className="text-gray-400">Date</TableHead>
                      <TableHead className="text-gray-400">Status</TableHead>
                      <TableHead className="text-gray-400">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {stats?.messages.map((msg) => (
                      <TableRow
                        key={msg.id}
                        className={`border-white/5 ${!msg.isRead ? 'bg-purple-500/5' : ''}`}
                      >
                        <TableCell className="text-gray-200 font-medium">{msg.name}</TableCell>
                        <TableCell className="text-gray-400 text-sm">{msg.email}</TableCell>
                        <TableCell className="text-gray-300 text-sm max-w-[200px] truncate">
                          {msg.subject}
                        </TableCell>
                        <TableCell className="text-gray-400 text-sm whitespace-nowrap">
                          <span className="flex items-center gap-1">
                            <Clock size={12} />
                            {new Date(msg.createdAt).toLocaleDateString()}
                          </span>
                        </TableCell>
                        <TableCell>
                          {msg.isRead ? (
                            <Badge variant="outline" className="border-emerald-500/30 text-emerald-400 bg-emerald-500/10">
                              <CheckCircle2 size={12} className="mr-1" />
                              Read
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="border-purple-500/30 text-purple-400 bg-purple-500/10">
                              Unread
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          {!msg.isRead && (
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleMarkRead(msg.id)}
                              className="text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10 text-xs"
                            >
                              Mark Read
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
