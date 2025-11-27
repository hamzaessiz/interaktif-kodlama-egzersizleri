import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';

interface UserWithProgress {
  userId: string;
  username: string;
  completed: number;
  total: number;
  completedExercises: string[];
}

export default function AdminDashboard({ onBack }: { onBack: () => void }) {
  const { data: users = [], isLoading } = useQuery<UserWithProgress[]>({
    queryKey: ['/api/admin/users'],
    queryFn: async () => {
      const userId_local = localStorage.getItem('userId');
      const res = await fetch('/api/admin/users', {
        headers: { 'x-user-id': userId_local || '' }
      });
      if (!res.ok) {
        console.error('[AdminDashboard] Fetch failed:', res.status, res.statusText);
        return [];
      }
      const data = await res.json();
      return Array.isArray(data) ? data : [];
    },
  });

  return (
    <div className="w-full h-full p-4 bg-background overflow-y-auto">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-2 mb-6">
          <Button size="icon" variant="ghost" onClick={onBack} data-testid="button-back-admin">
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <h1 className="text-3xl font-bold">Admin Paneli</h1>
        </div>

        {isLoading ? (
          <div className="flex justify-center">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : users.length === 0 ? (
          <Card className="p-6 text-center text-muted-foreground">
            Henüz kayıtlı kullanıcı yok
          </Card>
        ) : (
          <div className="space-y-4">
            <div className="text-sm text-muted-foreground mb-4">
              Toplam {users.length} kullanıcı
            </div>
            {users.map((user) => (
              <Card key={user.userId} className="p-4 hover-elevate">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-semibold text-lg">{user.username}</h3>
                    <p className="text-sm text-muted-foreground">ID: {user.userId}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{user.completed}/{user.total}</p>
                    <p className="text-sm text-muted-foreground">Alıştırma Tamamlandı</p>
                  </div>
                </div>
                <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all"
                    style={{ width: `${user.total > 0 ? (user.completed / user.total) * 100 : 0}%` }}
                    data-testid={`progress-bar-${user.userId}`}
                  />
                </div>
                {user.completedExercises.length > 0 && (
                  <p className="text-xs text-muted-foreground mt-2">
                    Tamamlanan: {user.completedExercises.join(', ')}
                  </p>
                )}
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
