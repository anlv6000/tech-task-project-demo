import { useState } from 'react';
import { UserLayout } from '../../components/layouts/UserLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Switch } from '../../components/ui/switch';
import { Label } from '../../components/ui/label';
import { 
  Bell, 
  CheckCircle, 
  MessageSquare, 
  UserPlus, 
  Calendar,
  Settings,
  Check,
  Trash2
} from 'lucide-react';

interface Notification {
  id: number;
  type: 'task' | 'comment' | 'mention' | 'deadline' | 'member';
  title: string;
  message: string;
  time: string;
  read: boolean;
  project?: string;
}

export default function Notifications() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      type: 'task',
      title: 'Task được phân công',
      message: 'Bạn được phân công task "Database Optimization"',
      time: '5 phút trước',
      read: false,
      project: 'Backend Development',
    },
    {
      id: 2,
      type: 'comment',
      title: 'Bình luận mới',
      message: 'Nguyễn Văn A đã bình luận trong task "API Integration"',
      time: '15 phút trước',
      read: false,
      project: 'Mobile App',
    },
    {
      id: 3,
      type: 'mention',
      title: 'Được nhắc đến',
      message: '@You đã được nhắc trong "Component Library" bởi Lê Văn C',
      time: '1 giờ trước',
      read: false,
      project: 'Website Redesign',
    },
    {
      id: 4,
      type: 'deadline',
      title: 'Deadline sắp đến',
      message: 'Task "User Testing" sẽ đến hạn trong 2 ngày',
      time: '2 giờ trước',
      read: true,
      project: 'Product Launch',
    },
    {
      id: 5,
      type: 'member',
      title: 'Thành viên mới',
      message: 'Hoàng Văn E đã được thêm vào project "Website Redesign"',
      time: '3 giờ trước',
      read: true,
      project: 'Website Redesign',
    },
    {
      id: 6,
      type: 'task',
      title: 'Task hoàn thành',
      message: 'Trần Thị B đã hoàn thành task "Design Homepage"',
      time: '1 ngày trước',
      read: true,
      project: 'Website Redesign',
    },
  ]);

  const [settings, setSettings] = useState({
    emailNotifications: true,
    taskAssigned: true,
    comments: true,
    mentions: true,
    deadlineReminders: true,
    projectUpdates: true,
    weeklyDigest: false,
  });

  const getIcon = (type: Notification['type']) => {
    const icons = {
      task: CheckCircle,
      comment: MessageSquare,
      mention: MessageSquare,
      deadline: Calendar,
      member: UserPlus,
    };
    const Icon = icons[type];
    return <Icon className="w-5 h-5" />;
  };

  const getIconColor = (type: Notification['type']) => {
    const colors = {
      task: 'bg-blue-100 text-blue-600',
      comment: 'bg-green-100 text-green-600',
      mention: 'bg-purple-100 text-purple-600',
      deadline: 'bg-orange-100 text-orange-600',
      member: 'bg-indigo-100 text-indigo-600',
    };
    return colors[type];
  };

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const unreadCount = notifications.filter(n => !n.read).length;
  const unreadNotifications = notifications.filter(n => !n.read);
  const readNotifications = notifications.filter(n => n.read);

  return (
    <UserLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
            <p className="text-gray-600 mt-1">
              {unreadCount} thông báo chưa đọc
            </p>
          </div>
          <Button variant="outline" onClick={markAllAsRead}>
            <Check className="w-4 h-4 mr-2" />
            Đánh dấu đã đọc tất cả
          </Button>
        </div>

        <Tabs defaultValue="all" className="space-y-6">
          <TabsList>
            <TabsTrigger value="all">
              Tất cả ({notifications.length})
            </TabsTrigger>
            <TabsTrigger value="unread">
              Chưa đọc ({unreadCount})
            </TabsTrigger>
            <TabsTrigger value="settings">
              <Settings className="w-4 h-4 mr-2" />
              Cài đặt
            </TabsTrigger>
          </TabsList>

          {/* All Notifications */}
          <TabsContent value="all" className="space-y-3">
            {notifications.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Bell className="w-12 h-12 text-gray-300 mb-4" />
                  <p className="text-gray-500">Không có thông báo nào</p>
                </CardContent>
              </Card>
            ) : (
              notifications.map((notification) => (
                <Card 
                  key={notification.id}
                  className={`transition-all ${!notification.read ? 'bg-blue-50 border-blue-200' : ''}`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${getIconColor(notification.type)}`}>
                        {getIcon(notification.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <h4 className="font-medium text-gray-900">{notification.title}</h4>
                              {!notification.read && (
                                <Badge className="bg-blue-600">Mới</Badge>
                              )}
                            </div>
                            <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                            <div className="flex items-center gap-3 mt-2">
                              <span className="text-xs text-gray-500">{notification.time}</span>
                              {notification.project && (
                                <>
                                  <span className="text-xs text-gray-400">•</span>
                                  <span className="text-xs text-gray-500">{notification.project}</span>
                                </>
                              )}
                            </div>
                          </div>
                          <div className="flex gap-2">
                            {!notification.read && (
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => markAsRead(notification.id)}
                              >
                                <Check className="w-4 h-4" />
                              </Button>
                            )}
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-red-600"
                              onClick={() => deleteNotification(notification.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          {/* Unread Notifications */}
          <TabsContent value="unread" className="space-y-3">
            {unreadNotifications.length === 0 ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <CheckCircle className="w-12 h-12 text-green-500 mb-4" />
                  <p className="text-gray-500">Bạn đã đọc hết thông báo!</p>
                </CardContent>
              </Card>
            ) : (
              unreadNotifications.map((notification) => (
                <Card key={notification.id} className="bg-blue-50 border-blue-200">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${getIconColor(notification.type)}`}>
                        {getIcon(notification.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <h4 className="font-medium text-gray-900">{notification.title}</h4>
                              <Badge className="bg-blue-600">Mới</Badge>
                            </div>
                            <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                            <div className="flex items-center gap-3 mt-2">
                              <span className="text-xs text-gray-500">{notification.time}</span>
                              {notification.project && (
                                <>
                                  <span className="text-xs text-gray-400">•</span>
                                  <span className="text-xs text-gray-500">{notification.project}</span>
                                </>
                              )}
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8"
                              onClick={() => markAsRead(notification.id)}
                            >
                              <Check className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-red-600"
                              onClick={() => deleteNotification(notification.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          {/* Settings */}
          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle>Cài đặt thông báo</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Email Notifications</Label>
                      <p className="text-sm text-gray-500">Nhận thông báo qua email</p>
                    </div>
                    <Switch
                      checked={settings.emailNotifications}
                      onCheckedChange={(checked) =>
                        setSettings({ ...settings, emailNotifications: checked })
                      }
                    />
                  </div>

                  <div className="border-t pt-4 space-y-4">
                    <h4 className="font-medium text-sm text-gray-900">Loại thông báo</h4>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Task được phân công</Label>
                        <p className="text-sm text-gray-500">Khi bạn được phân công task mới</p>
                      </div>
                      <Switch
                        checked={settings.taskAssigned}
                        onCheckedChange={(checked) =>
                          setSettings({ ...settings, taskAssigned: checked })
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Bình luận</Label>
                        <p className="text-sm text-gray-500">Khi có bình luận trong tasks của bạn</p>
                      </div>
                      <Switch
                        checked={settings.comments}
                        onCheckedChange={(checked) =>
                          setSettings({ ...settings, comments: checked })
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Được nhắc đến</Label>
                        <p className="text-sm text-gray-500">Khi ai đó nhắc đến bạn (@mention)</p>
                      </div>
                      <Switch
                        checked={settings.mentions}
                        onCheckedChange={(checked) =>
                          setSettings({ ...settings, mentions: checked })
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Nhắc nhở deadline</Label>
                        <p className="text-sm text-gray-500">Nhắc nhở khi task sắp đến hạn</p>
                      </div>
                      <Switch
                        checked={settings.deadlineReminders}
                        onCheckedChange={(checked) =>
                          setSettings({ ...settings, deadlineReminders: checked })
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Cập nhật project</Label>
                        <p className="text-sm text-gray-500">Thông báo về các thay đổi trong project</p>
                      </div>
                      <Switch
                        checked={settings.projectUpdates}
                        onCheckedChange={(checked) =>
                          setSettings({ ...settings, projectUpdates: checked })
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Weekly Digest</Label>
                        <p className="text-sm text-gray-500">Tổng hợp hoạt động hàng tuần</p>
                      </div>
                      <Switch
                        checked={settings.weeklyDigest}
                        onCheckedChange={(checked) =>
                          setSettings({ ...settings, weeklyDigest: checked })
                        }
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </UserLayout>
  );
}
