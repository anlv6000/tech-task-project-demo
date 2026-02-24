import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { UserLayout } from '../../components/layouts/UserLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Avatar, AvatarFallback } from '../../components/ui/avatar';
import { Textarea } from '../../components/ui/textarea';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { 
  ArrowLeft,
  Calendar,
  User,
  Clock,
  Paperclip,
  Send,
  Download,
  Trash2,
  Edit
} from 'lucide-react';
import { toast } from 'sonner';

export default function TaskDetail() {
  const { id } = useParams();
  const [task, setTask] = useState({
    id: 3,
    title: 'Create Component Library',
    description: 'Xây dựng thư viện components tái sử dụng cho toàn bộ dự án. Bao gồm buttons, forms, cards, modals và các components UI cơ bản khác.',
    status: 'in-progress',
    priority: 'high',
    assignee: 'Phạm Thị D',
    deadline: '2026-02-25',
    project: 'Website Redesign',
    createdAt: '2026-02-15',
  });

  const [newComment, setNewComment] = useState('');
  const [comments, setComments] = useState([
    {
      id: 1,
      author: 'Nguyễn Văn A',
      content: 'Đã review design, trông rất tốt! Hãy focus vào responsive design nhé.',
      time: '2 giờ trước',
      avatar: 'NA',
    },
    {
      id: 2,
      author: 'Phạm Thị D',
      content: 'Đã hoàn thành 70% components. Sẽ push code lên GitHub trước 5pm.',
      time: '1 giờ trước',
      avatar: 'PD',
    },
    {
      id: 3,
      author: 'Lê Văn C',
      content: '@Phạm Thị D Nhớ thêm TypeScript types cho các props nhé!',
      time: '30 phút trước',
      avatar: 'LC',
    },
  ]);

  const [attachments, setAttachments] = useState([
    { id: 1, name: 'component-designs.fig', size: '2.4 MB', uploadedBy: 'Trần Thị B', uploadedAt: '2026-02-16' },
    { id: 2, name: 'style-guide.pdf', size: '1.8 MB', uploadedBy: 'Nguyễn Văn A', uploadedAt: '2026-02-15' },
  ]);

  const [workLogs, setWorkLogs] = useState([
    { id: 1, date: '2026-02-24', hours: 4, note: 'Xây dựng Button và Input components', user: 'Phạm Thị D' },
    { id: 2, date: '2026-02-23', hours: 5, note: 'Setup Storybook và viết documentation', user: 'Phạm Thị D' },
    { id: 3, date: '2026-02-22', hours: 3, note: 'Research best practices cho component library', user: 'Phạm Thị D' },
  ]);

  const [isEditing, setIsEditing] = useState(false);

  const handleAddComment = () => {
    if (!newComment.trim()) return;

    const comment = {
      id: comments.length + 1,
      author: 'Current User',
      content: newComment,
      time: 'Vừa xong',
      avatar: 'CU',
    };

    setComments([...comments, comment]);
    setNewComment('');
    toast.success('Đã thêm bình luận');
  };

  const handleStatusChange = (newStatus: string) => {
    setTask({ ...task, status: newStatus });
    toast.success('Đã cập nhật trạng thái');
  };

  const priorityColor = {
    low: 'bg-green-100 text-green-700',
    medium: 'bg-yellow-100 text-yellow-700',
    high: 'bg-red-100 text-red-700',
  };

  const statusColor = {
    'todo': 'bg-blue-100 text-blue-700',
    'in-progress': 'bg-yellow-100 text-yellow-700',
    'done': 'bg-green-100 text-green-700',
  };

  return (
    <UserLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/tasks">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div className="flex-1">
              {isEditing ? (
                <Input
                  value={task.title}
                  onChange={(e) => setTask({ ...task, title: e.target.value })}
                  className="text-2xl font-bold"
                />
              ) : (
                <h1 className="text-3xl font-bold text-gray-900">{task.title}</h1>
              )}
              <div className="flex items-center gap-3 mt-2">
                <Badge className={priorityColor[task.priority as keyof typeof priorityColor]}>
                  {task.priority === 'high' ? 'Cao' :
                   task.priority === 'medium' ? 'Trung bình' : 'Thấp'}
                </Badge>
                <Badge className={statusColor[task.status as keyof typeof statusColor]}>
                  {task.status === 'done' ? 'Hoàn thành' :
                   task.status === 'in-progress' ? 'Đang làm' : 'Chưa làm'}
                </Badge>
                <span className="text-sm text-gray-600">{task.project}</span>
              </div>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={() => setIsEditing(!isEditing)}
          >
            <Edit className="w-4 h-4 mr-2" />
            {isEditing ? 'Lưu' : 'Chỉnh sửa'}
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle>Mô tả</CardTitle>
              </CardHeader>
              <CardContent>
                {isEditing ? (
                  <Textarea
                    value={task.description}
                    onChange={(e) => setTask({ ...task, description: e.target.value })}
                    rows={4}
                  />
                ) : (
                  <p className="text-gray-700">{task.description}</p>
                )}
              </CardContent>
            </Card>

            {/* Comments */}
            <Card>
              <CardHeader>
                <CardTitle>Bình luận ({comments.length})</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4 max-h-[400px] overflow-y-auto">
                  {comments.map((comment) => (
                    <div key={comment.id} className="flex gap-3">
                      <Avatar>
                        <AvatarFallback className="bg-indigo-100 text-indigo-600">
                          {comment.avatar}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-sm">{comment.author}</span>
                          <span className="text-xs text-gray-500">{comment.time}</span>
                        </div>
                        <p className="text-sm text-gray-700 mt-1">{comment.content}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2 pt-4 border-t">
                  <Textarea
                    placeholder="Thêm bình luận..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    rows={2}
                    className="flex-1"
                  />
                  <Button onClick={handleAddComment} size="icon">
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Attachments */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>File đính kèm ({attachments.length})</CardTitle>
                  <Button variant="outline" size="sm">
                    <Paperclip className="w-4 h-4 mr-2" />
                    Upload
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {attachments.map((file) => (
                    <div key={file.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <Paperclip className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="font-medium text-sm">{file.name}</p>
                          <p className="text-xs text-gray-500">
                            {file.size} • {file.uploadedBy} • {file.uploadedAt}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-red-600">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Work Log */}
            <Card>
              <CardHeader>
                <CardTitle>Work Log</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {workLogs.map((log) => (
                    <div key={log.id} className="flex items-start gap-3 p-3 border rounded-lg">
                      <Clock className="w-5 h-5 text-gray-400 mt-0.5" />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-sm">{log.date}</span>
                          <Badge variant="outline">{log.hours}h</Badge>
                        </div>
                        <p className="text-sm text-gray-700 mt-1">{log.note}</p>
                        <p className="text-xs text-gray-500 mt-1">{log.user}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">
                  <Clock className="w-4 h-4 mr-2" />
                  Log Work
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Task Info */}
            <Card>
              <CardHeader>
                <CardTitle>Thông tin</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Trạng thái</Label>
                  <Select value={task.status} onValueChange={handleStatusChange}>
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todo">Chưa làm</SelectItem>
                      <SelectItem value="in-progress">Đang làm</SelectItem>
                      <SelectItem value="done">Hoàn thành</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2 pt-2 border-t">
                  <div className="flex items-center gap-2 text-sm">
                    <User className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600">Assignee:</span>
                    <span className="font-medium">{task.assignee}</span>
                  </div>

                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600">Deadline:</span>
                    <span className="font-medium">{task.deadline}</span>
                  </div>

                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-600">Created:</span>
                    <span className="font-medium">{task.createdAt}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <User className="w-4 h-4 mr-2" />
                  Chỉ định người khác
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="w-4 h-4 mr-2" />
                  Đổi deadline
                </Button>
                <Button variant="outline" className="w-full justify-start text-red-600 hover:text-red-700">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Xóa task
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </UserLayout>
  );
}
