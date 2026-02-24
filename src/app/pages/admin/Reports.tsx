import { AdminLayout } from '../../components/layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Download } from 'lucide-react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

export default function AdminReports() {
  const globalProgressData = [
    { project: 'Website', progress: 75 },
    { project: 'Mobile App', progress: 45 },
    { project: 'Marketing', progress: 60 },
    { project: 'Database', progress: 100 },
    { project: 'API', progress: 30 },
  ];

  const userActivityData = [
    { name: 'Week 1', logins: 120, tasks: 45, comments: 78 },
    { name: 'Week 2', logins: 145, tasks: 52, comments: 89 },
    { name: 'Week 3', logins: 132, tasks: 48, comments: 67 },
    { name: 'Week 4', logins: 158, tasks: 61, comments: 94 },
  ];

  const taskDistributionData = [
    { name: 'Completed', value: 456, color: '#10b981' },
    { name: 'In Progress', value: 234, color: '#f59e0b' },
    { name: 'To Do', value: 178, color: '#6366f1' },
    { name: 'Overdue', value: 45, color: '#ef4444' },
  ];

  const workloadData = [
    { user: 'Nguyễn Văn A', hours: 42 },
    { user: 'Trần Thị B', hours: 38 },
    { user: 'Lê Văn C', hours: 45 },
    { user: 'Phạm Thị D', hours: 40 },
    { user: 'Hoàng Văn E', hours: 35 },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Global Reports</h1>
            <p className="text-gray-600 mt-1">Tổng hợp báo cáo toàn hệ thống</p>
          </div>
          <div className="flex gap-3">
            <Select defaultValue="month">
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week">Tuần này</SelectItem>
                <SelectItem value="month">Tháng này</SelectItem>
                <SelectItem value="quarter">Quý này</SelectItem>
                <SelectItem value="year">Năm nay</SelectItem>
              </SelectContent>
            </Select>
            <Button>
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-sm text-gray-600">Total Projects</p>
              <p className="text-3xl font-bold mt-1">42</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-sm text-gray-600">Total Tasks</p>
              <p className="text-3xl font-bold mt-1">913</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-sm text-gray-600">Active Users</p>
              <p className="text-3xl font-bold mt-1">156</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-sm text-gray-600">Avg Completion</p>
              <p className="text-3xl font-bold mt-1">68%</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row 1 */}
        <div className="grid lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Global Project Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={globalProgressData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="project" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="progress" fill="#6366f1" name="Progress %" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>User Activity Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={userActivityData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="logins" stroke="#3b82f6" name="Logins" />
                  <Line type="monotone" dataKey="tasks" stroke="#10b981" name="Tasks" />
                  <Line type="monotone" dataKey="comments" stroke="#f59e0b" name="Comments" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row 2 */}
        <div className="grid lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Task Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={taskDistributionData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {taskDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Top Contributors (Hours)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={workloadData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="user" type="category" width={100} />
                  <Tooltip />
                  <Bar dataKey="hours" fill="#a855f7" name="Hours" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Table */}
        <Card>
          <CardHeader>
            <CardTitle>Project Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-medium">Project</th>
                    <th className="text-left py-3 px-4 font-medium">Lead</th>
                    <th className="text-left py-3 px-4 font-medium">Team</th>
                    <th className="text-left py-3 px-4 font-medium">Tasks</th>
                    <th className="text-left py-3 px-4 font-medium">Progress</th>
                    <th className="text-left py-3 px-4 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">Website Redesign</td>
                    <td className="py-3 px-4">Nguyễn Văn A</td>
                    <td className="py-3 px-4">5 members</td>
                    <td className="py-3 px-4">24 tasks</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 h-2 rounded-full overflow-hidden">
                          <div className="bg-green-500 h-full" style={{ width: '75%' }} />
                        </div>
                        <span className="text-sm">75%</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-sm">Active</span>
                    </td>
                  </tr>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">Mobile App</td>
                    <td className="py-3 px-4">Trần Thị B</td>
                    <td className="py-3 px-4">8 members</td>
                    <td className="py-3 px-4">18 tasks</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 h-2 rounded-full overflow-hidden">
                          <div className="bg-yellow-500 h-full" style={{ width: '45%' }} />
                        </div>
                        <span className="text-sm">45%</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-sm">Active</span>
                    </td>
                  </tr>
                  <tr className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">Marketing Campaign</td>
                    <td className="py-3 px-4">Lê Văn C</td>
                    <td className="py-3 px-4">4 members</td>
                    <td className="py-3 px-4">15 tasks</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 h-2 rounded-full overflow-hidden">
                          <div className="bg-green-500 h-full" style={{ width: '60%' }} />
                        </div>
                        <span className="text-sm">60%</span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-sm">Active</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
