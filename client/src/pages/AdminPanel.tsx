import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trash2, Edit2, Shield } from 'lucide-react';
import { queryClient } from '@/lib/queryClient';

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState<'users' | 'exercises'>('users');

  const { data: users = [], refetch: refetchUsers, isLoading: usersLoading } = useQuery({
    queryKey: ['/api/admin/users'],
    queryFn: async () => {
      const userId_local = localStorage.getItem('userId');
      console.log('[AdminPanel] Fetching users with userId:', userId_local);
      const res = await fetch('/api/admin/users', {
        headers: { 'x-user-id': userId_local || '' }
      });
      if (!res.ok) {
        console.error('[AdminPanel] Users fetch failed:', res.status, res.statusText);
        return [];
      }
      const data = await res.json();
      console.log('[AdminPanel] Users fetched:', data);
      return Array.isArray(data) ? data : [];
    },
  });

  const { data: exercises = [], isLoading: exercisesLoading } = useQuery({
    queryKey: ['/api/admin/exercises'],
    queryFn: async () => {
      const userId_local = localStorage.getItem('userId');
      const res = await fetch('/api/admin/exercises', {
        headers: { 'x-user-id': userId_local || '' }
      });
      if (!res.ok) return [];
      const data = await res.json();
      return Array.isArray(data) ? data : [];
    },
  });

  const handleToggleAdmin = async (userId: string, newRole: 'editor' | 'user') => {
    try {
      const userId_local = localStorage.getItem('userId');
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: 'PATCH',
        headers: { 
          'Content-Type': 'application/json',
          'x-user-id': userId_local || ''
        },
        body: JSON.stringify({ role: newRole }),
      });
      if (!res.ok) {
        const error = await res.json();
        console.error('Error updating user:', error);
        return;
      }
      queryClient.invalidateQueries({ queryKey: ['/api/admin/users'] });
    } catch (error) {
      console.error('Error updating user:', error);
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (confirm('Bu kullanıcıyı silmek istediğinize emin misiniz?')) {
      try {
        const userId_local = localStorage.getItem('userId');
        const res = await fetch(`/api/admin/users/${userId}`, { 
          method: 'DELETE',
          headers: {
            'x-user-id': userId_local || ''
          }
        });
        if (!res.ok) {
          const error = await res.json();
          console.error('Error deleting user:', error);
          return;
        }
        queryClient.invalidateQueries({ queryKey: ['/api/admin/users'] });
      } catch (error) {
        console.error('Error deleting user:', error);
      }
    }
  };

  const handleDeleteExercise = async (exerciseId: string) => {
    if (confirm('Bu egzersizi silmek istediğinize emin misiniz?')) {
      try {
        const userId_local = localStorage.getItem('userId');
        const res = await fetch(`/api/admin/exercises/${exerciseId}`, { 
          method: 'DELETE',
          headers: {
            'x-user-id': userId_local || ''
          }
        });
        if (!res.ok) {
          const error = await res.json();
          console.error('Error deleting exercise:', error);
          return;
        }
        queryClient.invalidateQueries({ queryKey: ['/api/admin/exercises'] });
      } catch (error) {
        console.error('Error deleting exercise:', error);
      }
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">Admin Paneli</h1>
        <p className="text-muted-foreground">Egzersizleri ve kullanıcıları yönetin</p>
      </div>

      <div className="flex gap-2 mb-6 bg-sidebar-accent/20 p-1 rounded w-fit">
        <button
          onClick={() => setActiveTab('users')}
          className={`px-4 py-2 text-sm font-medium rounded transition-colors ${
            activeTab === 'users'
              ? 'bg-sidebar-accent text-sidebar-accent-foreground'
              : 'text-muted-foreground hover:text-foreground'
          }`}
          data-testid="tab-admin-users"
        >
          Kullanıcılar
        </button>
        <button
          onClick={() => setActiveTab('exercises')}
          className={`px-4 py-2 text-sm font-medium rounded transition-colors ${
            activeTab === 'exercises'
              ? 'bg-sidebar-accent text-sidebar-accent-foreground'
              : 'text-muted-foreground hover:text-foreground'
          }`}
          data-testid="tab-admin-exercises"
        >
          Egzersizler
        </button>
      </div>

      {activeTab === 'users' && (
        <div className="space-y-4">
          {usersLoading ? (
            <Card className="p-4 text-center text-muted-foreground">
              Yükleniyor...
            </Card>
          ) : Array.isArray(users) && users.length > 0 ? (
            users.map((user: any) => (
              <Card key={user.userId || user.id} className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">{user.username}</h3>
                    <p className="text-sm text-muted-foreground">
                      {user.completed}/{user.total} egzersiz tamamlandı
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={user.role === 'master_admin' ? 'destructive' : user.role === 'editor' ? 'default' : 'outline'}>
                      {user.role === 'master_admin' ? 'Master Admin' : user.role === 'editor' ? 'Editor' : 'Kullanıcı'}
                    </Badge>
                    {user.role !== 'master_admin' && (
                      <>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => handleToggleAdmin(user.userId, user.role === 'editor' ? 'user' : 'editor')}
                          data-testid={`button-admin-toggle-${user.userId}`}
                          title={user.role === 'editor' ? 'Editör yetkileri kaldır' : 'Editör yap'}
                        >
                          <Shield className="w-4 h-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="text-destructive hover:text-destructive"
                          onClick={() => handleDeleteUser(user.userId)}
                          data-testid={`button-delete-user-${user.userId}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <Card className="p-4 text-center text-muted-foreground">
              Henüz kullanıcı yok
            </Card>
          )}
        </div>
      )}

      {activeTab === 'exercises' && (
        <div className="space-y-4">
          {exercises?.map((exercise: any) => (
            <Card key={exercise.id} className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h3 className="font-semibold">{exercise.title}</h3>
                  <div className="flex gap-2 mt-2">
                    <Badge variant="outline">{exercise.category}</Badge>
                    <Badge variant="outline">{exercise.difficulty}</Badge>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="icon" variant="ghost">
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="text-destructive hover:text-destructive"
                    onClick={() => handleDeleteExercise(exercise.id)}
                    data-testid={`button-delete-exercise-${exercise.id}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
