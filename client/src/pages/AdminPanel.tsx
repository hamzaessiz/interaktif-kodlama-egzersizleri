import { useState, useEffect } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Trash2, Edit2, Search, Plus, Download, Settings } from 'lucide-react';
import { queryClient } from '@/lib/queryClient';
import ExerciseEditModal from './ExerciseEditModal';
import { useToast } from '@/hooks/use-toast';
import type { Exercise } from '@shared/schema';

export default function AdminPanel() {
  const [, navigate] = useLocation();
  const [activeTab, setActiveTab] = useState<'users' | 'exercises'>('users');
  const [languageTab, setLanguageTab] = useState<'csharp' | 'python'>('csharp');
  const [editingExercise, setEditingExercise] = useState<Exercise | null | 'new'>(null);
  const [searchUser, setSearchUser] = useState('');
  const [searchExercise, setSearchExercise] = useState('');
  const [userPage, setUserPage] = useState(1);
  const { toast } = useToast();
  const userId = localStorage.getItem('userId');
  const USERS_PER_PAGE = 9;

  // Get current user
  const { data: currentUser, isLoading: userLoading } = useQuery({
    queryKey: ['/api/auth/me'],
    queryFn: async () => {
      const res = await fetch('/api/auth/me', {
        headers: { 'x-user-id': userId || '' }
      });
      return res.ok ? res.json() : null;
    },
  });

  // Check role
  const isMasterAdmin = currentUser?.isMasterAdmin;
  const isEditor = currentUser?.isAdmin && !isMasterAdmin;

  // Redirect if not authorized
  useEffect(() => {
    if (!userLoading && (!currentUser || (!isMasterAdmin && !isEditor))) {
      navigate('/');
    }
  }, [currentUser, userLoading, navigate, isMasterAdmin, isEditor]);

  // Fetch users (master admin only)
  const { data: users = [], isLoading: usersLoading } = useQuery({
    queryKey: ['/api/admin/users'],
    enabled: !!isMasterAdmin,
    queryFn: async () => {
      const res = await fetch('/api/admin/users', {
        headers: { 'x-user-id': userId || '' }
      });
      return res.ok ? res.json() : [];
    },
  });

  // Fetch exercises
  const { data: exercises = [], isLoading: exercisesLoading } = useQuery({
    queryKey: ['/api/admin/exercises'],
    enabled: !!isMasterAdmin || !!isEditor,
    queryFn: async () => {
      const res = await fetch('/api/admin/exercises', {
        headers: { 'x-user-id': userId || '' }
      });
      return res.ok ? res.json() : [];
    },
  });

  // Bulk import
  const { mutate: bulkImport, isPending: isImporting } = useMutation({
    mutationFn: async () => {
      const res = await fetch('/api/admin/exercises/bulk', {
        method: 'POST',
        headers: { 'x-user-id': userId || '' },
      });
      if (!res.ok) throw new Error('Import failed');
      return res.json();
    },
    onSuccess: (data) => {
      toast({ title: `${data.inserted} egzersiz eklendi` });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/exercises'] });
    },
  });

  // Handlers

  const handleDeleteExercise = async (exerciseId: string) => {
    if (!confirm('Sil?')) return;
    try {
      const res = await fetch(`/api/admin/exercises/${exerciseId}`, {
        method: 'DELETE',
        headers: { 'x-user-id': userId || '' }
      });
      if (res.ok) {
        queryClient.invalidateQueries({ queryKey: ['/api/admin/exercises'] });
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleSaveExercise = async (exercise: Exercise) => {
    try {
      const isNew = exercise.id.startsWith('new-');
      const dbFormat = {
        ...(isNew && { id: Date.now().toString() }),
        ...(!isNew && { id: exercise.id }),
        title: exercise.title,
        category: exercise.category,
        difficulty: exercise.difficulty,
        description: exercise.description,
        instructions: JSON.stringify(exercise.instructions),
        hints: JSON.stringify(exercise.hints),
        starterCode: exercise.starterCode,
        solution: exercise.solution,
        testCases: JSON.stringify(exercise.testCases),
      };

      const res = await fetch(
        isNew ? '/api/admin/exercises' : `/api/admin/exercises/${exercise.id}`,
        {
          method: isNew ? 'POST' : 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            'x-user-id': userId || ''
          },
          body: JSON.stringify(dbFormat)
        }
      );

      if (res.ok) {
        toast({ title: 'Kaydedildi' });
        queryClient.invalidateQueries({ queryKey: ['/api/admin/exercises'] });
        setEditingExercise(null);
      }
    } catch (error) {
      console.error(error);
      toast({ title: 'Hata' });
    }
  };

  const handleToggleAdmin = async (userId: string, isAdmin: boolean) => {
    try {
      await fetch(`/api/admin/users/${userId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-user-id': localStorage.getItem('userId') || ''
        },
        body: JSON.stringify({ isAdmin: !isAdmin })
      });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/users'] });
    } catch (error) {
      console.error(error);
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if (!confirm('Sil?')) return;
    try {
      await fetch(`/api/admin/users/${userId}`, {
        method: 'DELETE',
        headers: { 'x-user-id': localStorage.getItem('userId') || '' }
      });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/users'] });
    } catch (error) {
      console.error(error);
    }
  };

  if (userLoading) {
    return <div className="p-4">Yükleniyor...</div>;
  }

  // Filter and convert exercises
  const filteredExercises = exercises
    .filter((ex: any) => {
      const isCSharp = languageTab === 'csharp' && !ex.category?.startsWith('py_');
      const isPython = languageTab === 'python' && ex.category?.startsWith('py_');
      const matchesSearch = ex.title?.toLowerCase().includes(searchExercise.toLowerCase());
      return (isCSharp || isPython) && matchesSearch;
    })
    .map((ex: any): Exercise => ({
      ...ex,
      instructions: typeof ex.instructions === 'string' ? JSON.parse(ex.instructions) : ex.instructions || [],
      hints: typeof ex.hints === 'string' ? JSON.parse(ex.hints) : ex.hints || [],
      testCases: typeof ex.testCases === 'string' ? JSON.parse(ex.testCases) : ex.testCases || [],
      status: ex.status || 'in_progress' as const,
    }));

  return (
    <>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="border-b">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Settings className="w-5 h-5 text-primary" />
              <h1 className="text-lg font-semibold">{isMasterAdmin ? 'Yönetim' : 'Düzenleme'}</h1>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-6xl mx-auto px-6 py-8">
          {/* Navigation Tabs */}
          {isMasterAdmin && (
            <div className="flex gap-2 mb-6 border-b">
              <Button
                onClick={() => setActiveTab('users')}
                variant={activeTab === 'users' ? 'default' : 'ghost'}
                size="sm"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary"
              >
                Kullanıcılar
              </Button>
              <Button
                onClick={() => setActiveTab('exercises')}
                variant={activeTab === 'exercises' ? 'default' : 'ghost'}
                size="sm"
                className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary"
              >
                Egzersizler
              </Button>
            </div>
          )}

          {/* Users Tab */}
          {isMasterAdmin && activeTab === 'users' && (
            <div>
              <div className="relative mb-6 max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Ara..."
                  value={searchUser}
                  onChange={(e) => setSearchUser(e.target.value)}
                  className="pl-10"
                />
              </div>

              {usersLoading ? (
                <div className="flex justify-center py-8"><div className="animate-spin w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full"></div></div>
              ) : (
                <>
                  <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                    {users
                      .filter((u: any) => u.username.toLowerCase().includes(searchUser.toLowerCase()))
                      .slice((userPage - 1) * USERS_PER_PAGE, userPage * USERS_PER_PAGE)
                      .map((user: any) => (
                        <Card key={user.userId} className="p-3">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="font-medium text-sm">{user.username}</h3>
                            <Badge variant="outline" className="text-xs">{user.completed}/{user.total}</Badge>
                          </div>
                          <div className="flex gap-1 mb-3">
                            {user.isMasterAdmin && <Badge className="text-xs">Master</Badge>}
                            {user.isAdmin && !user.isMasterAdmin && <Badge className="text-xs">Editor</Badge>}
                          </div>
                          <div className="flex gap-2">
                            {!user.isMasterAdmin && (
                              <>
                                <Button size="sm" variant="outline" onClick={() => handleToggleAdmin(user.userId, user.isAdmin)} className="flex-1 text-xs">
                                  {user.isAdmin ? 'Çıkar' : 'Admin'}
                                </Button>
                                <Button size="sm" variant="ghost" onClick={() => handleDeleteUser(user.userId)} className="text-destructive">
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </>
                            )}
                          </div>
                        </Card>
                      ))}
                  </div>

                  <div className="flex items-center justify-center gap-2 mt-6">
                    <Button onClick={() => setUserPage(p => Math.max(1, p - 1))} disabled={userPage === 1} size="sm" variant="outline">Geri</Button>
                    <span className="text-xs text-muted-foreground">{userPage}</span>
                    <Button onClick={() => setUserPage(p => p + 1)} disabled={userPage * USERS_PER_PAGE >= users.length} size="sm" variant="outline">İleri</Button>
                  </div>
                </>
              )}
            </div>
          )}

          {/* Exercises Tab */}
          {activeTab === 'exercises' && (
            <div>
              {/* Actions Bar */}
              <div className="flex items-center gap-3 mb-6 flex-wrap">
                <div className="flex gap-1 bg-muted p-1 rounded-lg">
                  <Button onClick={() => setLanguageTab('csharp')} variant={languageTab === 'csharp' ? 'default' : 'ghost'} size="sm" className="rounded-md">C#</Button>
                  <Button onClick={() => setLanguageTab('python')} variant={languageTab === 'python' ? 'default' : 'ghost'} size="sm" className="rounded-md">Python</Button>
                </div>
                <div className="relative flex-1 min-w-48">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input placeholder="Ara..." value={searchExercise} onChange={(e) => setSearchExercise(e.target.value)} className="pl-10 h-9" />
                </div>
                <Button onClick={() => setEditingExercise('new')} size="sm" className="gap-1" data-testid="button-add-exercise">
                  <Plus className="w-4 h-4" /> Ekle
                </Button>
                <Button onClick={() => bulkImport()} disabled={isImporting || exercises.length > 0} size="sm" variant="outline" className="gap-1">
                  <Download className="w-4 h-4" /> {isImporting ? 'Yükleniyor' : 'Yükle'}
                </Button>
              </div>

              {/* Exercises Grid */}
              {exercisesLoading ? (
                <div className="flex justify-center py-12"><div className="animate-spin w-8 h-8 border-4 border-primary/20 border-t-primary rounded-full"></div></div>
              ) : filteredExercises.length > 0 ? (
                <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {filteredExercises.map((ex: Exercise) => (
                    <Card key={ex.id} className="p-3 flex flex-col">
                      <h3 className="font-medium text-sm line-clamp-1 mb-1">{ex.title}</h3>
                      <p className="text-xs text-muted-foreground line-clamp-1 mb-2">{ex.description}</p>
                      <div className="flex gap-1 mb-3">
                        <Badge variant="secondary" className="text-xs">{ex.difficulty}</Badge>
                        <Badge variant="outline" className="text-xs">{ex.category}</Badge>
                      </div>
                      <div className="flex gap-2 mt-auto pt-2 border-t">
                        <Button onClick={() => setEditingExercise(ex)} size="sm" className="flex-1 text-xs">Düzenle</Button>
                        <Button onClick={() => handleDeleteExercise(ex.id)} size="sm" variant="ghost" className="px-2">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="flex justify-center py-12">
                  <div className="text-center text-muted-foreground">
                    <p className="text-sm mb-1">Egzersiz yok</p>
                    <p className="text-xs">"Ekle" butonuyla yeni egzersiz oluşturun</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Edit Modal */}
      <ExerciseEditModal
        exercise={editingExercise}
        open={!!editingExercise}
        onClose={() => setEditingExercise(null)}
        onSave={handleSaveExercise}
      />
    </>
  );
}
