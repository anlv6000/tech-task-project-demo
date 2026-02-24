import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { UserLayout } from '../../components/layouts/UserLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { 
  CheckSquare, 
  Clock, 
  FolderKanban, 
  Plus,
  Calendar,
  MessageSquare,
  TrendingUp
} from 'lucide-react';
import { Progress } from '../../components/ui/progress';

export default function Dashboard() {
  const [stats, setStats] = useState({
    tasksAssigned: 12,
    upcomingDeadlines: 3,
    projectsActive: 5,
    completionRate: 78,
  });

  const recentActivities = [
    {
      id: 1,
      type: 'task',
      message: 'Hoàn thành task "Design Homepage"',
      time: '2 giờ trước',
      project: 'Website Redesign',
    },
    {
      id: 2,
      type: 'comment',
      message: 'Nguyễn Văn A đã bình luận trong "API Integration"',
      time: '4 giờ trước',
      project: 'Mobile App',
    },
    {
      id: 3,
      type: 'deadline',
      message: 'Deadline "User Testing" sắp đến hạn',
      time: '1 ngày trước',
      project: 'Product Launch',
    },
    {
      id: 4,
      type: 'task',
      message: 'Được phân công task mới "Database Optimization"',
      time: '2 ngày trước',
      project: 'Backend Development',
    },
  ];

  const upcomingTasks = [
    {
      id: 1,
      title: 'Complete UI Design',
      project: 'Website Redesign',
      deadline: '2026-02-26',
      priority: 'high',
    },
    {
      id: 2,
      title: 'Code Review',
      project: 'Mobile App',
      deadline: '2026-02-27',
      priority: 'medium',
    },
    {
      id: 3,
      title: 'Write Documentation',
      project: 'Backend Development',
      deadline: '2026-02-28',
      priority: 'low',
    },
  ];

  return (
    <UserLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 mt-1">Chào mừng trở lại! Đây là tổng quan công việc của bạn.</p>
          </div>
          <div className="flex gap-3">
            <Link to="/projects">
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Tạo Project
              </Button>
            </Link>
            <Link to="/tasks">
              <Button variant="outline">
                <Plus className="w-4 h-4 mr-2" />
                Tạo Task
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Tasks được giao
              </CardTitle>
              <CheckSquare className="w-4 h-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.tasksAssigned}</div>
              <p className="text-xs text-gray-500 mt-1">+2 từ tuần trước</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Deadline gần nhất
              </CardTitle>
              <Clock className="w-4 h-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.upcomingDeadlines}</div>
              <p className="text-xs text-gray-500 mt-1">Trong 3 ngày tới</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Projects đang làm
              </CardTitle>
              <FolderKanban className="w-4 h-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.projectsActive}</div>
              <p className="text-xs text-gray-500 mt-1">Từ tổng 8 projects</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Tỷ lệ hoàn thành
              </CardTitle>
              <TrendingUp className="w-4 h-4 text-gray-400" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stats.completionRate}%</div>
              <Progress value={stats.completionRate} className="mt-2" />
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Hoạt động gần đây</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3 pb-4 border-b last:border-0">
                    <div className={`w-2 h-2 rounded-full mt-2 ${
                      activity.type === 'task' ? 'bg-green-500' :
                      activity.type === 'comment' ? 'bg-blue-500' :
                      'bg-orange-500'
                    }`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">{activity.message}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-gray-500">{activity.project}</span>
                        <span className="text-xs text-gray-400">•</span>
                        <span className="text-xs text-gray-500">{activity.time}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Tasks */}
          <Card>
            <CardHeader>
              <CardTitle>Tasks sắp đến hạn</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {upcomingTasks.map((task) => (
                  <div key={task.id} className="p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm text-gray-900">{task.title}</h4>
                        <p className="text-xs text-gray-500 mt-1">{task.project}</p>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        task.priority === 'high' ? 'bg-red-100 text-red-700' :
                        task.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {task.priority === 'high' ? 'Cao' :
                         task.priority === 'medium' ? 'Trung bình' : 'Thấp'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                      <Calendar className="w-3 h-3" />
                      <span>{task.deadline}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </UserLayout>
  );
}
