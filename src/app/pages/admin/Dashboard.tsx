import { AdminLayout } from '../../components/layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { 
  Users, 
  FolderKanban, 
  CheckSquare, 
  TrendingUp,
  Activity,
  Clock,
  AlertTriangle
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';

export default function AdminDashboard() {
  const stats = [
    {
      title: 'Tổng số Users',
      value: '156',
      change: '+12',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      title: 'Tổng số Projects',
      value: '42',
      change: '+5',
      icon: FolderKanban,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      title: 'Tổng số Tasks',
      value: '1,284',
      change: '+156',
      icon: CheckSquare,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      title: 'System Health',
      value: '98%',
      change: 'Healthy',
      icon: Activity,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
  ];

  const userGrowthData = [
    { month: 'Jan', users: 45 },
    { month: 'Feb', users: 67 },
    { month: 'Mar', users: 89 },
    { month: 'Apr', users: 112 },
    { month: 'May', users: 134 },
    { month: 'Jun', users: 156 },
  ];

  const projectActivityData = [
    { name: 'Week 1', created: 3, completed: 2, active: 8 },
    { name: 'Week 2', created: 5, completed: 4, active: 9 },
    { name: 'Week 3', created: 4, completed: 3, active: 10 },
    { name: 'Week 4', created: 2, completed: 5, active: 7 },
  ];

  const recentActivities = [
    {
      id: 1,
      user: 'Nguyễn Văn A',
      action: 'Tạo project mới',
      target: 'Website Redesign v2',
      time: '5 phút trước',
    },
    {
      id: 2,
      user: 'Trần Thị B',
      action: 'Hoàn thành task',
      target: 'UI Design',
      time: '15 phút trước',
    },
    {
      id: 3,
      user: 'Admin',
      action: 'Thêm user mới',
      target: 'Lê Văn E',
      time: '1 giờ trước',
    },
    {
      id: 4,
      user: 'Phạm Thị D',
      action: 'Cập nhật project',
      target: 'Mobile App Development',
      time: '2 giờ trước',
    },
  ];

  const systemLogs = [
    { id: 1, level: 'info', message: 'Database backup completed successfully', time: '10:30 AM' },
    { id: 2, level: 'warning', message: 'High CPU usage detected (85%)', time: '09:15 AM' },
    { id: 3, level: 'info', message: '50 users logged in today', time: '08:00 AM' },
    { id: 4, level: 'error', message: 'Failed to send email notification', time: '07:45 AM' },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-1">Tổng quan hệ thống và quản lý toàn diện</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <Card key={stat.title}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">{stat.title}</p>
                    <p className="text-3xl font-bold mt-1">{stat.value}</p>
                    <p className="text-sm text-green-600 mt-1">
                      {stat.change} {stat.title === 'System Health' ? '' : 'this month'}
                    </p>
                  </div>
                  <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>User Growth</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={userGrowthData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="users" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    name="Users"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Project Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={projectActivityData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="created" fill="#3b82f6" name="Created" />
                  <Bar dataKey="completed" fill="#10b981" name="Completed" />
                  <Bar dataKey="active" fill="#f59e0b" name="Active" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Activities */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3 pb-4 border-b last:border-0">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm">
                        <span className="font-medium">{activity.user}</span>{' '}
                        <span className="text-gray-600">{activity.action}</span>{' '}
                        <span className="font-medium text-blue-600">{activity.target}</span>
                      </p>
                      <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* System Logs */}
          <Card>
            <CardHeader>
              <CardTitle>System Logs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {systemLogs.map((log) => (
                  <div key={log.id} className="flex items-start gap-3 p-3 border rounded-lg">
                    <div className={`w-2 h-2 rounded-full mt-1.5 ${
                      log.level === 'error' ? 'bg-red-500' :
                      log.level === 'warning' ? 'bg-yellow-500' :
                      'bg-green-500'
                    }`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900">{log.message}</p>
                      <p className="text-xs text-gray-500 mt-1">{log.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
