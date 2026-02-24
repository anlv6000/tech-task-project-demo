import { useState } from 'react';
import { AdminLayout } from '../../components/layouts/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import { 
  Search, 
  MoreVertical,
  Archive,
  Trash2,
  Users,
  Calendar,
  Filter
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../../components/ui/dropdown-menu';
import { toast } from 'sonner';

interface Project {
  id: number;
  name: string;
  description: string;
  lead: string;
  members: number;
  progress: number;
  status: 'active' | 'archived' | 'completed';
  deadline: string;
  tasks: number;
}

export default function ProjectManagement() {
  const [searchQuery, setSearchQuery] = useState('');

  const [projects, setProjects] = useState<Project[]>([
    {
      id: 1,
      name: 'Website Redesign',
      description: 'Làm mới giao diện website công ty',
      lead: 'Nguyễn Văn A',
      members: 5,
      progress: 75,
      status: 'active',
      deadline: '2026-03-15',
      tasks: 24,
    },
    {
      id: 2,
      name: 'Mobile App Development',
      description: 'Phát triển ứng dụng mobile cho iOS và Android',
      lead: 'Trần Thị B',
      members: 8,
      progress: 45,
      status: 'active',
      deadline: '2026-04-20',
      tasks: 18,
    },
    {
      id: 3,
      name: 'Marketing Campaign',
      description: 'Chiến dịch marketing Q1 2026',
      lead: 'Lê Văn C',
      members: 4,
      progress: 60,
      status: 'active',
      deadline: '2026-03-31',
      tasks: 15,
    },
    {
      id: 4,
      name: 'Database Migration',
      description: 'Chuyển đổi database sang PostgreSQL',
      lead: 'Phạm Thị D',
      members: 3,
      progress: 100,
      status: 'completed',
      deadline: '2026-02-28',
      tasks: 12,
    },
    {
      id: 5,
      name: 'Old System Maintenance',
      description: 'Bảo trì hệ thống cũ',
      lead: 'Hoàng Văn E',
      members: 2,
      progress: 50,
      status: 'archived',
      deadline: '2025-12-31',
      tasks: 8,
    },
  ]);

  const handleArchiveProject = (projectId: number) => {
    setProjects(projects.map(p =>
      p.id === projectId ? { ...p, status: 'archived' as const } : p
    ));
    toast.success('Đã archive project');
  };

  const handleDeleteProject = (projectId: number) => {
    setProjects(projects.filter(p => p.id !== projectId));
    toast.success('Đã xóa project');
  };

  const filteredProjects = projects.filter(project =>
    project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const statusConfig = {
    active: { label: 'Active', className: 'bg-green-100 text-green-700' },
    archived: { label: 'Archived', className: 'bg-gray-100 text-gray-700' },
    completed: { label: 'Completed', className: 'bg-blue-100 text-blue-700' },
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Project Management</h1>
          <p className="text-gray-600 mt-1">Quản lý tất cả projects trong hệ thống</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-gray-600">Active Projects</p>
                <p className="text-3xl font-bold mt-1">
                  {projects.filter(p => p.status === 'active').length}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-gray-600">Completed Projects</p>
                <p className="text-3xl font-bold mt-1">
                  {projects.filter(p => p.status === 'completed').length}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-gray-600">Archived Projects</p>
                <p className="text-3xl font-bold mt-1">
                  {projects.filter(p => p.status === 'archived').length}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Tìm kiếm projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Lọc
          </Button>
        </div>

        {/* Projects Table */}
        <Card>
          <CardHeader>
            <CardTitle>Danh sách Projects ({filteredProjects.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredProjects.map((project) => (
                <div key={project.id} className="p-4 border rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-lg">{project.name}</h3>
                        <Badge className={statusConfig[project.status].className}>
                          {statusConfig[project.status].label}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600 mb-3">{project.description}</p>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-3">
                        <div>
                          <p className="text-xs text-gray-500">Project Lead</p>
                          <p className="text-sm font-medium">{project.lead}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Team Size</p>
                          <p className="text-sm font-medium">
                            <Users className="w-3 h-3 inline mr-1" />
                            {project.members} members
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Deadline</p>
                          <p className="text-sm font-medium">
                            <Calendar className="w-3 h-3 inline mr-1" />
                            {project.deadline}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500">Tasks</p>
                          <p className="text-sm font-medium">{project.tasks} tasks</p>
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="text-gray-600">Progress</span>
                          <span className="font-medium">{project.progress}%</span>
                        </div>
                        <Progress value={project.progress} />
                      </div>
                    </div>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          Edit Project
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          Reassign Admin
                        </DropdownMenuItem>
                        {project.status === 'active' && (
                          <DropdownMenuItem onClick={() => handleArchiveProject(project.id)}>
                            <Archive className="w-4 h-4 mr-2" />
                            Archive
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem 
                          className="text-red-600"
                          onClick={() => handleDeleteProject(project.id)}
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
