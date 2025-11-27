import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trash2, Edit2, Shield } from 'lucide-react';
import { queryClient } from '@/lib/queryClient';

export default function AdminPanel() {
  const userId = localStorage.getItem('userId');

  // Get current user info to determine their role
  const { data: currentUser } = useQuery({
    queryKey: ['/api/auth/me', userId],
    queryFn: async () => {
      if (!userId) return null;
      const res = await fetch('/api/auth/me', {
        headers: { 'x-user-id': userId }
      });
      if (!res.ok) return null;
      return res.json();
    },
  });

  const isMasterAdmin = currentUser?.isMasterAdmin;
  const isEditor = currentUser?.isAdmin && !isMasterAdmin;

  // Only fetch users if master admin
  const { data: users = [], isLoading: usersLoading } = useQuery({
    queryKey: ['/api/admin/users'],
    enabled: isMasterAdmin,
    queryFn: async () => {
      const res = await fetch('/api/admin/users', {
        headers: { 'x-user-id': userId || '' }
      });
      if (!res.ok) return [];
      return res.json();
    },
  });

  // Only fetch exercises if editor
  const { data: exercises = [], isLoading: exercisesLoading } = useQuery({
    queryKey: ['/api/admin/exercises'],
    enabled: isEditor,
    queryFn: async () => {
      const res = await fetch('/api/admin/exercises', {
        headers: { 'x-user-id': userId || '' }
      });
      if (!res.ok) return [];
      return res.json();
    },
  });

  const handleToggleAdmin = async (userId: string, newIsAdmin: boolean) => {
    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: 'PATCH',
        headers: { 
          'Content-Type': 'application/json',
          'x-user-id': localStorage.getItem('userId') || ''
        },
        body: JSON.stringify({ isAdmin: newIsAdmin }),
      });
      if (!res.ok) {
        console.error('Error updating user:', await res.json());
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
        const res = await fetch(`/api/admin/users/${userId}`, { 
          method: 'DELETE',
          headers: {
            'x-user-id': localStorage.getItem('userId') || ''
          }
        });
        if (!res.ok) {
          console.error('Error deleting user:', await res.json());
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
        const res = await fetch(`/api/admin/exercises/${exerciseId}`, { 
          method: 'DELETE',
          headers: {
            'x-user-id': localStorage.getItem('userId') || ''
          }
        });
        if (!res.ok) {
          console.error('Error deleting exercise:', await res.json());
          return;
        }
        queryClient.invalidateQueries({ queryKey: ['/api/admin/exercises'] });
      } catch (error) {
        console.error('Error deleting exercise:', error);
      }
    }
  };

  // Master Admin Panel
  if (isMasterAdmin) {
    return (
      <div className="p-6 max-w-6xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Admin Paneli</h1>
          <p className="text-muted-foreground">Kullanıcıları ve rolleri yönetin</p>
        </div>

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
                    <Badge variant={user.isMasterAdmin ? 'destructive' : user.isAdmin ? 'default' : 'outline'}>
                      {user.isMasterAdmin ? 'Master Admin' : user.isAdmin ? 'Admin' : 'Kullanıcı'}
                    </Badge>
                    {!user.isMasterAdmin && (
                      <>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => handleToggleAdmin(user.userId, !user.isAdmin)}
                          data-testid={`button-admin-toggle-${user.userId}`}
                          title={user.isAdmin ? 'Admin yetkileri kaldır' : 'Admin yap'}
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
      </div>
    );
  }

  // Editor Panel
  if (isEditor) {
    return (
      <div className="p-6 max-w-6xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Egzersiz Yönetimi</h1>
          <p className="text-muted-foreground">Egzersizleri düzenleyin ve yönetin</p>
        </div>

        <div className="space-y-4">
          {exercisesLoading ? (
            <Card className="p-4 text-center text-muted-foreground">
              Yükleniyor...
            </Card>
          ) : Array.isArray(exercises) && exercises.length > 0 ? (
            exercises.map((exercise: any) => (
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
            ))
          ) : (
            <Card className="p-4 text-center text-muted-foreground">
              Henüz egzersiz yok
            </Card>
          )}
        </div>
      </div>
    );
  }

  // Not authorized
  return (
    <div className="p-6 max-w-6xl mx-auto">
      <Card className="p-6 text-center">
        <h2 className="text-xl font-semibold text-destructive">Yetkisiz Erişim</h2>
        <p className="text-muted-foreground mt-2">Bu sayfaya erişim hakkınız yok</p>
      </Card>
    </div>
  );
}
