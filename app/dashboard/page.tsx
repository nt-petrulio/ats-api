'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Key, Copy, Trash2, Plus, TrendingUp, Clock } from 'lucide-react';

interface ApiKey {
  key: string;
  name: string;
  tier: string;
  usageCount: number;
  monthlyLimit: number;
  createdAt: string;
  lastUsed?: string;
}

export default function Dashboard() {
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([]);
  const [newKeyName, setNewKeyName] = useState('');
  const [showNewKey, setShowNewKey] = useState(false);
  const [generatedKey, setGeneratedKey] = useState('');

  useEffect(() => {
    fetchApiKeys();
  }, []);

  const fetchApiKeys = async () => {
    try {
      const response = await fetch('/ats-api/api/keys');
      if (response.ok) {
        const data = await response.json();
        setApiKeys(data.keys || []);
      }
    } catch (error) {
      console.error('Error fetching API keys:', error);
    }
  };

  const generateKey = async () => {
    if (!newKeyName.trim()) {
      alert('Please enter a name for the API key');
      return;
    }

    try {
      const response = await fetch('/ats-api/api/keys', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newKeyName, tier: 'free' }),
      });

      if (response.ok) {
        const data = await response.json();
        setGeneratedKey(data.key.key);
        setShowNewKey(true);
        setNewKeyName('');
        fetchApiKeys();
      }
    } catch (error) {
      console.error('Error generating API key:', error);
    }
  };

  const deleteKey = async (key: string) => {
    if (!confirm('Are you sure you want to delete this API key?')) return;

    try {
      const response = await fetch('/ats-api/api/keys', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key }),
      });

      if (response.ok) {
        fetchApiKeys();
      }
    } catch (error) {
      console.error('Error deleting API key:', error);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-900 to-zinc-950 text-white">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-950/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Key className="w-6 h-6 text-blue-400" />
            <h1 className="text-xl font-bold">API Dashboard</h1>
          </div>
          <Button variant="outline" className="border-zinc-700 hover:bg-zinc-800">
            Sign Out
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-zinc-900 border-zinc-800 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-zinc-400 text-sm mb-1">Total API Keys</p>
                <p className="text-3xl font-bold">{apiKeys.length}</p>
              </div>
              <Key className="w-10 h-10 text-blue-400" />
            </div>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-zinc-400 text-sm mb-1">Total Usage</p>
                <p className="text-3xl font-bold">
                  {apiKeys.reduce((sum, k) => sum + k.usageCount, 0)}
                </p>
              </div>
              <TrendingUp className="w-10 h-10 text-green-400" />
            </div>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-zinc-400 text-sm mb-1">Active Tier</p>
                <p className="text-3xl font-bold">Free</p>
              </div>
              <Clock className="w-10 h-10 text-yellow-400" />
            </div>
          </Card>
        </div>

        {/* Generate New Key */}
        <Card className="bg-zinc-900 border-zinc-800 p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">Generate New API Key</h2>
          <div className="flex gap-4">
            <div className="flex-1">
              <Label htmlFor="keyName" className="text-white mb-2 block">
                Key Name
              </Label>
              <Input
                id="keyName"
                type="text"
                placeholder="e.g., Production API Key"
                value={newKeyName}
                onChange={(e) => setNewKeyName(e.target.value)}
                className="bg-zinc-800 border-zinc-700 text-white"
              />
            </div>
            <div className="flex items-end">
              <Button
                onClick={generateKey}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Plus className="w-4 h-4 mr-2" />
                Generate Key
              </Button>
            </div>
          </div>

          {showNewKey && generatedKey && (
            <div className="mt-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
              <p className="text-green-400 text-sm font-semibold mb-2">
                ✓ API Key Generated
              </p>
              <p className="text-xs text-zinc-400 mb-3">
                Save this key now. You won't be able to see it again!
              </p>
              <div className="flex gap-2">
                <Input
                  value={generatedKey}
                  readOnly
                  className="bg-zinc-950 border-zinc-700 text-white font-mono text-sm"
                />
                <Button
                  onClick={() => copyToClipboard(generatedKey)}
                  className="bg-zinc-800 hover:bg-zinc-700"
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </Card>

        {/* API Keys Table */}
        <Card className="bg-zinc-900 border-zinc-800 p-6">
          <h2 className="text-xl font-semibold mb-4">Your API Keys</h2>
          {apiKeys.length === 0 ? (
            <p className="text-zinc-500 text-center py-8">
              No API keys yet. Generate one above to get started.
            </p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow className="border-zinc-800">
                  <TableHead className="text-zinc-400">Name</TableHead>
                  <TableHead className="text-zinc-400">Key</TableHead>
                  <TableHead className="text-zinc-400">Tier</TableHead>
                  <TableHead className="text-zinc-400">Usage</TableHead>
                  <TableHead className="text-zinc-400">Created</TableHead>
                  <TableHead className="text-zinc-400">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {apiKeys.map((apiKey) => (
                  <TableRow key={apiKey.key} className="border-zinc-800">
                    <TableCell className="font-medium text-white">
                      {apiKey.name}
                    </TableCell>
                    <TableCell className="font-mono text-sm text-zinc-400">
                      {apiKey.key.substring(0, 16)}...
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-zinc-800 text-zinc-300 border-zinc-700">
                        {apiKey.tier}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-zinc-300">
                      {apiKey.usageCount} / {apiKey.monthlyLimit}
                    </TableCell>
                    <TableCell className="text-zinc-400 text-sm">
                      {new Date(apiKey.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-zinc-700 hover:bg-zinc-800"
                          onClick={() => copyToClipboard(apiKey.key)}
                        >
                          <Copy className="w-3 h-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-red-500/30 hover:bg-red-500/10 text-red-400"
                          onClick={() => deleteKey(apiKey.key)}
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </Card>

        {/* Quick Start */}
        <Card className="bg-zinc-900 border-zinc-800 p-6 mt-8">
          <h2 className="text-xl font-semibold mb-4">Quick Start</h2>
          <p className="text-zinc-400 mb-4">
            Use your API key to start scoring resumes:
          </p>
          <pre className="bg-zinc-950 p-4 rounded-lg text-sm text-zinc-300 overflow-x-auto">
            <code>{`curl -X POST https://api.atsapi.pro/v1/score-resumes \\
  -H "x-api-key: YOUR_API_KEY" \\
  -F "file=@resume.pdf" \\
  -F "jobDescription=Software Engineer with Python..."`}</code>
          </pre>
        </Card>
      </div>
    </div>
  );
}
