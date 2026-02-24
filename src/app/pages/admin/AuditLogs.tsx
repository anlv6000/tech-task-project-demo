import { useState } from 'react';
import { AdminLayout } from '../../components/layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { 
  Search, 
  Filter,
  Download,
  UserPlus,
  Edit,
  Trash2,
  Shield,
  FolderPlus,
  FileEdit
} from 'lucide-react';

interface AuditLog {
  id: number;
  timestamp: string;
  user: string;
  action: string;
  target: string;
  type: 'create' | 'edit' | 'delete' | 'access';
  details: string;
  ip: string;
}

export default function AuditLogs() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('all');

  const auditLogs: AuditLog[] = [
    {
      id: 1,
      timestamp: '2026-02-24 14:30:25',
      user: 'Admin',
      action: 'CREATE',
      target: 'User',
      type: 'create',
      details: 'Created new user "Hoàng Văn F"',
      ip: '192.168.1.100',
    },
    {
      id: 2,
      timestamp: '2026-02-24 13:15:10',
      user: 'Nguyễn Văn A',
      action: 'EDIT',
      target: 'Project',
      type: 'edit',
      details: 'Updated project "Website Redesign" deadline',
      ip: '192.168.1.45',
    },
    {
      id: 3,
      timestamp: '2026-02-24 12:05:42',
      user: 'Admin',
      action: 'DELETE',
      target: 'Task',
      type: 'delete',
      details: 'Deleted task "Old Feature Implementation"',
      ip: '192.168.1.100',
    },
    {
      id: 4,
      timestamp: '2026-02-24 11:20:18',
      user: 'Trần Thị B',
      action: 'EDIT',
      target: 'User Profile',
      type: 'edit',
      details: 'Updated profile information',
      ip: '192.168.1.67',
    },
    {
      id: 5,
      timestamp: '2026-02-24 10:45:30',
      user: 'Admin',
      action: 'CREATE',
      target: 'Project',
      type: 'create',
      details: 'Created new project "Security Audit"',
      ip: '192.168.1.100',
    },
    {
      id: 6,
      timestamp: '2026-02-24 09:30:15',
      user: 'Admin',
      action: 'ACCESS',
      target: 'System Settings',
      type: 'access',
      details: 'Accessed system security settings',
      ip: '192.168.1.100',
    },
    {
      id: 7,
      timestamp: '2026-02-23 16:25:40',
      user: 'Lê Văn C',
      action: 'EDIT',
      target: 'Task',
      type: 'edit',
      details: 'Changed task status to "Completed"',
      ip: '192.168.1.52',
    },
    {
      id: 8,
      timestamp: '2026-02-23 15:10:22',
      user: 'Admin',
      action: 'DELETE',
      target: 'User',
      type: 'delete',
      details: 'Deleted inactive user "Test User"',
      ip: '192.168.1.100',
    },
  ];

  const getActionIcon = (type: AuditLog['type']) => {
    const icons = {
      create: UserPlus,
      edit: Edit,
      delete: Trash2,
      access: Shield,
    };
    return icons[type];
  };

  const getActionColor = (type: AuditLog['type']) => {
    const colors = {
      create: 'bg-green-100 text-green-700',
      edit: 'bg-blue-100 text-blue-700',
      delete: 'bg-red-100 text-red-700',
      access: 'bg-purple-100 text-purple-700',
    };
    return colors[type];
  };

  const filteredLogs = auditLogs.filter(log => {
    const matchesSearch = 
      log.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.details.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.target.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesFilter = filterType === 'all' || log.type === filterType;
    
    return matchesSearch && matchesFilter;
  });

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Audit Logs</h1>
            <p className="text-gray-600 mt-1">Theo dõi tất cả hoạt động quản trị trong hệ thống</p>
          </div>
          <Button>
            <Download className="w-4 h-4 mr-2" />
            Export Logs
          </Button>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6 text-center">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                <UserPlus className="w-5 h-5 text-green-600" />
              </div>
              <p className="text-sm text-gray-600">Created</p>
              <p className="text-2xl font-bold mt-1">
                {auditLogs.filter(l => l.type === 'create').length}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Edit className="w-5 h-5 text-blue-600" />
              </div>
              <p className="text-sm text-gray-600">Edited</p>
              <p className="text-2xl font-bold mt-1">
                {auditLogs.filter(l => l.type === 'edit').length}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Trash2 className="w-5 h-5 text-red-600" />
              </div>
              <p className="text-sm text-gray-600">Deleted</p>
              <p className="text-2xl font-bold mt-1">
                {auditLogs.filter(l => l.type === 'delete').length}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Shield className="w-5 h-5 text-purple-600" />
              </div>
              <p className="text-sm text-gray-600">Access</p>
              <p className="text-2xl font-bold mt-1">
                {auditLogs.filter(l => l.type === 'access').length}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Tìm kiếm logs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-full sm:w-[200px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tất cả actions</SelectItem>
              <SelectItem value="create">Create</SelectItem>
              <SelectItem value="edit">Edit</SelectItem>
              <SelectItem value="delete">Delete</SelectItem>
              <SelectItem value="access">Access</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Audit Logs Table */}
        <Card>
          <CardHeader>
            <CardTitle>Audit Trail ({filteredLogs.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {filteredLogs.map((log) => {
                const Icon = getActionIcon(log.type);
                return (
                  <div key={log.id} className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-start gap-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${getActionColor(log.type)}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <Badge className={getActionColor(log.type)}>
                                {log.action}
                              </Badge>
                              <span className="text-sm text-gray-600">{log.target}</span>
                            </div>
                            <p className="text-sm text-gray-900">{log.details}</p>
                          </div>
                          <span className="text-xs text-gray-500 whitespace-nowrap">
                            {log.timestamp}
                          </span>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          <span>User: <span className="font-medium">{log.user}</span></span>
                          <span>•</span>
                          <span>IP: <span className="font-medium">{log.ip}</span></span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
