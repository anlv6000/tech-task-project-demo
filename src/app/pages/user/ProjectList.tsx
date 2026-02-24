import { useState } from 'react';
import { Link } from 'react-router';
import { UserLayout } from '../../components/layouts/UserLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Progress } from '../../components/ui/progress';
import { Badge } from '../../components/ui/badge';
import { 
  Plus, 
  Search, 
  Calendar, 
  Users, 
  MoreVertical,
  Filter
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../../components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../../components/ui/dialog';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { toast } from 'sonner';

export default function ProjectList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [newProject, setNewProject] = useState({
    name: '',
    description: '',
    deadline: '',
  });

  const projects = [
    {
      id: 1,
      name: 'Website Redesign',
      description: 'Làm mới giao diện website công ty',
      deadline: '2026-03-15',
      progress: 75,
      members: 5,
      status: 'active',
      color: 'bg-blue-500',
    },
    {
      id: 2,
      name: 'Mobile App Development',
      description: 'Phát triển ứng dụng mobile cho iOS và Android',
      deadline: '2026-04-20',
      progress: 45,
      members: 8,
      status: 'active',
      color: 'bg-green-500',
    },
    {
      id: 3,
      name: 'Marketing Campaign',
      description: 'Chiến dịch marketing Q1 2026',
      deadline: '2026-03-31',
      progress: 60,
      members: 4,
      status: 'active',
      color: 'bg-purple-500',
    },
    {
      id: 4,
      name: 'Database Migration',
      description: 'Chuyển đổi database sang PostgreSQL',
      deadline: '2026-02-28',
      progress: 90,
      members: 3,
      status: 'active',
      color: 'bg-orange-500',
    },
    {
      id: 5,
      name: 'API Integration',
      description: 'Tích hợp các API bên thứ ba',
      deadline: '2026-03-10',
      progress: 30,
      members: 6,
      status: 'active',
      color: 'bg-red-500',
    },
    {
      id: 6,
      name: 'Security Audit',
      description: 'Kiểm tra và cải thiện bảo mật hệ thống',
      deadline: '2026-05-01',
      progress: 15,
      members: 4,
      status: 'active',
      color: 'bg-indigo-500',
    },
  ];

  const handleCreateProject = () => {
    if (!newProject.name || !newProject.description || !newProject.deadline) {
      toast.error('Vui lòng điền đầy đủ thông tin');
      return;
    }

    toast.success('Tạo project thành công!');
    setShowCreateDialog(false);
    setNewProject({ name: '', description: '', deadline: '' });
  };

  const filteredProjects = projects.filter(project =>
    project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <UserLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Projects</h1>
            <p className="text-gray-600 mt-1">Quản lý và theo dõi tất cả dự án của bạn</p>
          </div>
          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Tạo Project Mới
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Tạo Project Mới</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 mt-4">
                <div>
                  <Label htmlFor="project-name">Tên Project</Label>
                  <Input
                    id="project-name"
                    value={newProject.name}
                    onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                    placeholder="Nhập tên project"
                  />
                </div>
                <div>
                  <Label htmlFor="project-description">Mô tả</Label>
                  <Textarea
                    id="project-description"
                    value={newProject.description}
                    onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                    placeholder="Mô tả ngắn về project"
                    rows={3}
                  />
                </div>
                <div>
                  <Label htmlFor="project-deadline">Deadline</Label>
                  <Input
                    id="project-deadline"
                    type="date"
                    value={newProject.deadline}
                    onChange={(e) => setNewProject({ ...newProject, deadline: e.target.value })}
                  />
                </div>
                <Button onClick={handleCreateProject} className="w-full">
                  Tạo Project
                </Button>
              </div>
            </DialogContent>
          </Dialog>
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

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <Card key={project.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${project.color}`} />
                    <CardTitle className="text-lg">{project.name}</CardTitle>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Link to={`/projects/${project.id}`} className="w-full">
                          Xem chi tiết
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem>Chỉnh sửa</DropdownMenuItem>
                      <DropdownMenuItem>Chia sẻ</DropdownMenuItem>
                      <DropdownMenuItem className="text-red-600">Xóa</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-gray-600 line-clamp-2">{project.description}</p>

                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-gray-600">Tiến độ</span>
                    <span className="font-medium">{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} />
                </div>

                <div className="flex items-center justify-between pt-2 border-t">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>{project.deadline}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Users className="w-4 h-4" />
                    <span>{project.members}</span>
                  </div>
                </div>

                <Link to={`/projects/${project.id}`}>
                  <Button variant="outline" className="w-full">
                    Xem chi tiết
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </UserLayout>
  );
}
