import { useState } from 'react';
import { Link } from 'react-router';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { UserLayout } from '../../components/layouts/UserLayout';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Avatar, AvatarFallback } from '../../components/ui/avatar';
import { 
  Plus, 
  Calendar, 
  AlertCircle,
  MoreVertical
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../../components/ui/dialog';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { toast } from 'sonner';

interface Task {
  id: number;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'done';
  priority: 'low' | 'medium' | 'high';
  assignee: string;
  deadline: string;
  project: string;
}

interface TaskCardProps {
  task: Task;
  onMove: (taskId: number, newStatus: Task['status']) => void;
}

function TaskCard({ task, onMove }: TaskCardProps) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'task',
    item: { id: task.id, status: task.status },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  const priorityColor = {
    low: 'bg-green-100 text-green-700',
    medium: 'bg-yellow-100 text-yellow-700',
    high: 'bg-red-100 text-red-700',
  };

  return (
    <Link to={`/tasks/${task.id}`}>
      <Card
        ref={drag}
        className={`cursor-pointer hover:shadow-md transition-shadow ${
          isDragging ? 'opacity-50' : ''
        }`}
      >
        <CardContent className="p-4 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <h4 className="font-medium text-sm line-clamp-2">{task.title}</h4>
            <Button variant="ghost" size="icon" className="h-6 w-6">
              <MoreVertical className="w-3 h-3" />
            </Button>
          </div>

          <p className="text-xs text-gray-600 line-clamp-2">{task.description}</p>

          <div className="flex items-center justify-between">
            <Badge className={`text-xs ${priorityColor[task.priority]}`}>
              {task.priority === 'high' ? 'Cao' :
               task.priority === 'medium' ? 'TB' : 'Thấp'}
            </Badge>
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <Calendar className="w-3 h-3" />
              <span>{task.deadline}</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t">
            <span className="text-xs text-gray-500">{task.project}</span>
            <Avatar className="h-6 w-6">
              <AvatarFallback className="text-xs bg-indigo-100 text-indigo-600">
                {task.assignee.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

interface ColumnProps {
  title: string;
  status: Task['status'];
  tasks: Task[];
  onDrop: (taskId: number, newStatus: Task['status']) => void;
  count: number;
  color: string;
}

function Column({ title, status, tasks, onDrop, count, color }: ColumnProps) {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: 'task',
    drop: (item: { id: number; status: Task['status'] }) => {
      if (item.status !== status) {
        onDrop(item.id, status);
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  return (
    <div className="flex-1 min-w-[300px]">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${color}`} />
          <h3 className="font-semibold text-gray-900">{title}</h3>
          <Badge variant="outline">{count}</Badge>
        </div>
      </div>
      <div
        ref={drop}
        className={`space-y-3 min-h-[500px] p-3 rounded-lg border-2 border-dashed transition-colors ${
          isOver ? 'border-indigo-500 bg-indigo-50' : 'border-gray-200 bg-gray-50'
        }`}
      >
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onMove={onDrop} />
        ))}
      </div>
    </div>
  );
}

export default function TaskBoard() {
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    priority: 'medium' as Task['priority'],
    assignee: '',
    deadline: '',
    project: '',
  });

  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      title: 'Design Homepage Layout',
      description: 'Tạo wireframe và mockup cho trang chủ',
      status: 'done',
      priority: 'high',
      assignee: 'Trần Thị B',
      deadline: '2026-02-20',
      project: 'Website Redesign',
    },
    {
      id: 2,
      title: 'Implement Navigation Menu',
      description: 'Code responsive navigation với dropdown',
      status: 'done',
      priority: 'medium',
      assignee: 'Lê Văn C',
      deadline: '2026-02-22',
      project: 'Website Redesign',
    },
    {
      id: 3,
      title: 'Create Component Library',
      description: 'Xây dựng thư viện components tái sử dụng',
      status: 'in-progress',
      priority: 'high',
      assignee: 'Phạm Thị D',
      deadline: '2026-02-25',
      project: 'Website Redesign',
    },
    {
      id: 4,
      title: 'API Integration',
      description: 'Tích hợp REST API cho backend',
      status: 'in-progress',
      priority: 'high',
      assignee: 'Lê Văn C',
      deadline: '2026-02-28',
      project: 'Mobile App',
    },
    {
      id: 5,
      title: 'Write Unit Tests',
      description: 'Viết unit tests cho các components chính',
      status: 'todo',
      priority: 'medium',
      assignee: 'Hoàng Văn E',
      deadline: '2026-03-01',
      project: 'Website Redesign',
    },
    {
      id: 6,
      title: 'Database Migration',
      description: 'Migrate database sang PostgreSQL',
      status: 'todo',
      priority: 'high',
      assignee: 'Nguyễn Văn A',
      deadline: '2026-02-28',
      project: 'Backend Development',
    },
    {
      id: 7,
      title: 'Performance Optimization',
      description: 'Tối ưu tốc độ load trang',
      status: 'todo',
      priority: 'low',
      assignee: 'Lê Văn C',
      deadline: '2026-03-05',
      project: 'Website Redesign',
    },
  ]);

  const handleMoveTask = (taskId: number, newStatus: Task['status']) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
    toast.success('Đã cập nhật trạng thái task');
  };

  const handleCreateTask = () => {
    if (!newTask.title || !newTask.description || !newTask.deadline) {
      toast.error('Vui lòng điền đầy đủ thông tin');
      return;
    }

    const task: Task = {
      id: tasks.length + 1,
      title: newTask.title,
      description: newTask.description,
      status: 'todo',
      priority: newTask.priority,
      assignee: newTask.assignee || 'Unassigned',
      deadline: newTask.deadline,
      project: newTask.project || 'General',
    };

    setTasks([...tasks, task]);
    toast.success('Tạo task thành công!');
    setShowCreateDialog(false);
    setNewTask({
      title: '',
      description: '',
      priority: 'medium',
      assignee: '',
      deadline: '',
      project: '',
    });
  };

  const todoTasks = tasks.filter((t) => t.status === 'todo');
  const inProgressTasks = tasks.filter((t) => t.status === 'in-progress');
  const doneTasks = tasks.filter((t) => t.status === 'done');

  return (
    <UserLayout>
      <DndProvider backend={HTML5Backend}>
        <div className="space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Task Board</h1>
              <p className="text-gray-600 mt-1">Kéo thả tasks để cập nhật trạng thái</p>
            </div>
            <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Tạo Task Mới
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Tạo Task Mới</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 mt-4">
                  <div>
                    <Label htmlFor="task-title">Tiêu đề</Label>
                    <Input
                      id="task-title"
                      value={newTask.title}
                      onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                      placeholder="Nhập tiêu đề task"
                    />
                  </div>
                  <div>
                    <Label htmlFor="task-description">Mô tả</Label>
                    <Textarea
                      id="task-description"
                      value={newTask.description}
                      onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                      placeholder="Mô tả chi tiết task"
                      rows={3}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label htmlFor="task-priority">Độ ưu tiên</Label>
                      <Select
                        value={newTask.priority}
                        onValueChange={(value: Task['priority']) =>
                          setNewTask({ ...newTask, priority: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Thấp</SelectItem>
                          <SelectItem value="medium">Trung bình</SelectItem>
                          <SelectItem value="high">Cao</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="task-deadline">Deadline</Label>
                      <Input
                        id="task-deadline"
                        type="date"
                        value={newTask.deadline}
                        onChange={(e) => setNewTask({ ...newTask, deadline: e.target.value })}
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="task-assignee">Người thực hiện</Label>
                    <Input
                      id="task-assignee"
                      value={newTask.assignee}
                      onChange={(e) => setNewTask({ ...newTask, assignee: e.target.value })}
                      placeholder="Tên người thực hiện"
                    />
                  </div>
                  <div>
                    <Label htmlFor="task-project">Project</Label>
                    <Input
                      id="task-project"
                      value={newTask.project}
                      onChange={(e) => setNewTask({ ...newTask, project: e.target.value })}
                      placeholder="Tên project"
                    />
                  </div>
                  <Button onClick={handleCreateTask} className="w-full">
                    Tạo Task
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Kanban Board */}
          <div className="flex gap-6 overflow-x-auto pb-4">
            <Column
              title="To Do"
              status="todo"
              tasks={todoTasks}
              onDrop={handleMoveTask}
              count={todoTasks.length}
              color="bg-blue-500"
            />
            <Column
              title="In Progress"
              status="in-progress"
              tasks={inProgressTasks}
              onDrop={handleMoveTask}
              count={inProgressTasks.length}
              color="bg-yellow-500"
            />
            <Column
              title="Done"
              status="done"
              tasks={doneTasks}
              onDrop={handleMoveTask}
              count={doneTasks.length}
              color="bg-green-500"
            />
          </div>
        </div>
      </DndProvider>
    </UserLayout>
  );
}
