import { useState, useEffect } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Trash2, Edit2, Shield, Search, Plus, Download } from 'lucide-react';
import { queryClient } from '@/lib/queryClient';
import ExerciseEditModal from './ExerciseEditModal';
import { useToast } from '@/hooks/use-toast';
import type { Exercise } from '@shared/schema';

export default function AdminPanel() {
  const [, navigate] = useLocation();
  const [activeTab, setActiveTab] = useState<'users' | 'exercises'>('users');
  const [exerciseLanguageTab, setExerciseLanguageTab] = useState<'csharp' | 'python'>('csharp');
  const [editingExercise, setEditingExercise] = useState<Exercise | null | 'new'>(null);
  const [searchUser, setSearchUser] = useState('');
  const [searchExercise, setSearchExercise] = useState('');
  const [userPage, setUserPage] = useState(1);
  const USERS_PER_PAGE = 9;
  const userId = localStorage.getItem('userId');

  // Get current user info to determine their role
  const { data: currentUser, isLoading: userLoading } = useQuery({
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
  const { toast } = useToast();

  // Redirect if not authorized
  useEffect(() => {
    if (userLoading) return;
    if (!currentUser || (!isMasterAdmin && !isEditor)) {
      navigate('/');
    }
  }, [currentUser, userLoading, isMasterAdmin, isEditor, navigate]);

  // Bulk import exercises mutation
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
    onError: () => {
      toast({ title: 'Hata', description: 'Egzersiz ekleme başarısız', variant: 'destructive' });
    },
  });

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

  // Fetch exercises (both admin and editor)
  const { data: exercises = [], isLoading: exercisesLoading } = useQuery({
    queryKey: ['/api/admin/exercises'],
    enabled: isMasterAdmin || isEditor,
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

  const handleSaveExercise = async (exercise: Exercise) => {
    try {
      // Convert Exercise format to DB format
      const dbFormat = {
        id: exercise.id,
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
      
      const res = await fetch(`/api/admin/exercises/${exercise.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-user-id': localStorage.getItem('userId') || ''
        },
        body: JSON.stringify(dbFormat)
      });
      if (!res.ok) {
        console.error('Error updating exercise:', await res.json());
        return;
      }
      toast({ title: 'Egzersiz güncellendi' });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/exercises'] });
      setEditingExercise(null);
    } catch (error) {
      console.error('Error updating exercise:', error);
      toast({ title: 'Hata', description: 'Egzersiz güncellenirken hata oluştu', variant: 'destructive' });
    }
  };

  if (userLoading) {
    return (
      <div className="p-6 max-w-6xl mx-auto">
        <Card className="p-4 text-center text-muted-foreground">
          Yükleniyor...
        </Card>
      </div>
    );
  }

  // Master Admin Panel - Both users and exercises
  if (isMasterAdmin) {
    return (
      <div className="p-6 max-w-6xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Admin Paneli</h1>
          <p className="text-muted-foreground">Kullanıcıları ve egzersizleri yönetin</p>
        </div>

        {/* Tab Navigation */}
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

        {/* Users Tab */}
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
        )}

        {/* Exercises Tab */}
        {activeTab === 'exercises' && (
          <div className="space-y-4">
            {exercisesLoading ? (
              <Card className="p-4 text-center text-muted-foreground">
                Yükleniyor...
              </Card>
            ) : Array.isArray(exercises) && exercises.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {exercises
                  .filter((exercise: any) => {
                    const isCSharp = exerciseLanguageTab === 'csharp' && !exercise.category?.startsWith('py_');
                    const isPython = exerciseLanguageTab === 'python' && exercise.category?.startsWith('py_');
                    const matchesSearch = exercise.title?.toLowerCase().includes(searchExercise.toLowerCase()) ||
                      exercise.category?.toLowerCase().includes(searchExercise.toLowerCase());
                    return (isCSharp || isPython) && matchesSearch;
                  })
                  .map((exercise: any) => {
                    const convertedEx = {
                      ...exercise,
                      instructions: typeof exercise.instructions === 'string' ? JSON.parse(exercise.instructions) : exercise.instructions || [],
                      hints: typeof exercise.hints === 'string' ? JSON.parse(exercise.hints) : exercise.hints || [],
                      testCases: typeof exercise.testCases === 'string' ? JSON.parse(exercise.testCases) : exercise.testCases || [],
                      status: exercise.status || 'in_progress' as const,
                    };
                    return (
                    <Card key={exercise.id} className="p-4 flex flex-col">
                      <div className="space-y-3 flex-1">
                        <div>
                          <h3 className="font-bold text-base">{exercise.title}</h3>
                          <p className="text-xs text-muted-foreground mt-1">{exercise.description}</p>
                        </div>
                        <div className="flex gap-2 flex-wrap">
                          <Badge variant="outline" className="text-xs">{exercise.category}</Badge>
                          <Badge variant="outline" className="text-xs">{exercise.difficulty}</Badge>
                        </div>
                      </div>
                      <div className="flex gap-2 pt-3 border-t">
                        <Button 
                          variant="outline"
                          size="sm"
                          className="flex-1"
                          onClick={() => setEditingExercise(convertedEx)}
                          data-testid={`button-edit-exercise-${exercise.id}`}
                        >
                          <Edit2 className="w-4 h-4 mr-1" />
                          Düzenle
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-destructive hover:text-destructive"
                          onClick={() => handleDeleteExercise(exercise.id)}
                          data-testid={`button-delete-exercise-${exercise.id}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </Card>
                  );
                  })}
              </div>
            ) : (
              <Card className="p-4 text-center text-muted-foreground">
                Henüz egzersiz yok
              </Card>
            )}
          </div>
        )}
      </div>
    );
  }

  // Editor Panel - Only exercises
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
                    <Button 
                      size="icon" 
                      variant="ghost"
                      onClick={() => setEditingExercise(exercise)}
                    >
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

  return (
    <>
      {/* Master Admin - Users & Exercises */}
      {isMasterAdmin && (
        <div className="p-4 md:p-6 w-full overflow-y-auto max-h-[calc(100vh-60px)]">
          <div className="mb-6">
            <h1 className="text-2xl md:text-3xl font-bold mb-2">Admin Paneli</h1>
            <p className="text-muted-foreground text-sm md:text-base">Kullanıcıları ve egzersizleri yönetin</p>
          </div>

          {/* Tab Navigation - Responsive */}
          <div className="flex gap-2 mb-6 bg-sidebar-accent/20 p-1 rounded w-fit flex-wrap">
            <button
              onClick={() => setActiveTab('users')}
              className={`px-3 md:px-4 py-2 text-xs md:text-sm font-medium rounded transition-colors ${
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
              className={`px-3 md:px-4 py-2 text-xs md:text-sm font-medium rounded transition-colors ${
                activeTab === 'exercises'
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
              data-testid="tab-admin-exercises"
            >
              Egzersiz Düzenleme
            </button>
          </div>

          {/* Users Tab - Responsive Grid */}
          {activeTab === 'users' && (
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Kullanıcı ara..."
                  value={searchUser}
                  onChange={(e) => setSearchUser(e.target.value)}
                  className="pl-10"
                  data-testid="input-search-users"
                />
              </div>
              {usersLoading ? (
                <Card className="p-4 text-center text-muted-foreground">
                  Yükleniyor...
                </Card>
              ) : Array.isArray(users) && users.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {users
                      .filter((user: any) =>
                        user.username.toLowerCase().includes(searchUser.toLowerCase())
                      )
                      .slice((userPage - 1) * USERS_PER_PAGE, userPage * USERS_PER_PAGE)
                      .map((user: any) => (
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
                      ))}
                  </div>
                  {users.filter((user: any) =>
                    user.username.toLowerCase().includes(searchUser.toLowerCase())
                  ).length > USERS_PER_PAGE && (
                    <div className="flex justify-center gap-2 mt-6">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setUserPage(p => Math.max(1, p - 1))}
                        disabled={userPage === 1}
                        data-testid="button-prev-page"
                      >
                        Önceki
                      </Button>
                      <span className="text-sm text-muted-foreground">
                        Sayfa {userPage} / {Math.ceil(users.filter((user: any) =>
                          user.username.toLowerCase().includes(searchUser.toLowerCase())
                        ).length / USERS_PER_PAGE)}
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setUserPage(p => p + 1)}
                        disabled={userPage * USERS_PER_PAGE >= users.filter((user: any) =>
                          user.username.toLowerCase().includes(searchUser.toLowerCase())
                        ).length}
                        data-testid="button-next-page"
                      >
                        Sonraki
                      </Button>
                    </div>
                  )}
                </>
              ) : (
                <Card className="p-4 text-center text-muted-foreground">
                  Henüz kullanıcı yok
                </Card>
              )}
            </div>
          )}

          {/* Exercises Tab - Responsive */}
          {activeTab === 'exercises' && (
            <div className="space-y-4 max-h-[calc(100vh-250px)] overflow-y-auto">
              <div className="flex gap-2 mb-4">
                <Button
                  onClick={() => setExerciseLanguageTab('csharp')}
                  variant={exerciseLanguageTab === 'csharp' ? 'default' : 'outline'}
                  size="sm"
                  data-testid="button-tab-csharp"
                >
                  C#
                </Button>
                <Button
                  onClick={() => setExerciseLanguageTab('python')}
                  variant={exerciseLanguageTab === 'python' ? 'default' : 'outline'}
                  size="sm"
                  data-testid="button-tab-python"
                >
                  Python
                </Button>
              </div>

              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Egzersiz ara..."
                    value={searchExercise}
                    onChange={(e) => setSearchExercise(e.target.value)}
                    className="pl-10"
                    data-testid="input-search-exercises"
                  />
                </div>
                <Button
                  onClick={() => setEditingExercise('new')}
                  variant="outline"
                  size="sm"
                  data-testid="button-add-exercise"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Ekle
                </Button>
                <Button
                  onClick={() => bulkImport()}
                  disabled={isImporting || exercises.length > 0}
                  variant="outline"
                  size="sm"
                  data-testid="button-bulk-import"
                >
                  <Download className="w-4 h-4 mr-1" />
                  {isImporting ? 'Yükleniyor...' : 'Yükle'}
                </Button>
              </div>
              {exercisesLoading ? (
                <Card className="p-4 text-center text-muted-foreground">
                  Yükleniyor...
                </Card>
              ) : Array.isArray(exercises) && exercises.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {exercises
                    .filter((exercise: any) => {
                      const isCSharp = exerciseLanguageTab === 'csharp' && !exercise.category?.startsWith('py_');
                      const isPython = exerciseLanguageTab === 'python' && exercise.category?.startsWith('py_');
                      const matchesSearch = exercise.title?.toLowerCase().includes(searchExercise.toLowerCase()) ||
                        exercise.category?.toLowerCase().includes(searchExercise.toLowerCase());
                      return (isCSharp || isPython) && matchesSearch;
                    })
                    .map((exercise: any) => {
                      const convertedEx = {
                        ...exercise,
                        instructions: typeof exercise.instructions === 'string' ? JSON.parse(exercise.instructions) : exercise.instructions || [],
                        hints: typeof exercise.hints === 'string' ? JSON.parse(exercise.hints) : exercise.hints || [],
                        testCases: typeof exercise.testCases === 'string' ? JSON.parse(exercise.testCases) : exercise.testCases || [],
                        status: exercise.status || 'in_progress' as const,
                      };
                      return (
                      <Card key={exercise.id} className="p-4 flex flex-col">
                        <div className="space-y-3 flex-1">
                          <div>
                            <h3 className="font-bold text-base">{exercise.title}</h3>
                            <p className="text-xs text-muted-foreground mt-1">{exercise.description}</p>
                          </div>
                          <div className="flex gap-2 flex-wrap">
                            <Badge variant="outline" className="text-xs">{exercise.category}</Badge>
                            <Badge variant="outline" className="text-xs">{exercise.difficulty}</Badge>
                          </div>
                        </div>
                        <div className="flex gap-2 pt-3 border-t">
                          <Button 
                            variant="outline"
                            size="sm"
                            className="flex-1"
                            onClick={() => setEditingExercise(convertedEx)}
                            data-testid={`button-edit-exercise-${exercise.id}`}
                          >
                            <Edit2 className="w-4 h-4 mr-1" />
                            Düzenle
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-destructive hover:text-destructive"
                            onClick={() => handleDeleteExercise(exercise.id)}
                            data-testid={`button-delete-exercise-${exercise.id}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </Card>
                    );
                    })}
                </div>
              ) : (
                <Card className="p-4 text-center text-muted-foreground">
                  Henüz egzersiz yok
                </Card>
              )}
            </div>
          )}
        </div>
      )}

      {/* Editor Only Panel - Responsive */}
      {isEditor && (
        <div className="p-4 md:p-6 w-full overflow-y-auto max-h-[calc(100vh-60px)]">
          <div className="mb-6">
            <h1 className="text-2xl md:text-3xl font-bold mb-2">Egzersiz Yönetimi</h1>
            <p className="text-muted-foreground text-sm md:text-base">Egzersizleri düzenleyin ve yönetin</p>
          </div>

          <div className="space-y-4">
            <div className="flex gap-2 mb-4">
              <Button
                onClick={() => setExerciseLanguageTab('csharp')}
                variant={exerciseLanguageTab === 'csharp' ? 'default' : 'outline'}
                size="sm"
                data-testid="button-tab-editor-csharp"
              >
                C#
              </Button>
              <Button
                onClick={() => setExerciseLanguageTab('python')}
                variant={exerciseLanguageTab === 'python' ? 'default' : 'outline'}
                size="sm"
                data-testid="button-tab-editor-python"
              >
                Python
              </Button>
            </div>

            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Egzersiz ara..."
                  value={searchExercise}
                  onChange={(e) => setSearchExercise(e.target.value)}
                  className="pl-10"
                  data-testid="input-search-editor-exercises"
                />
              </div>
              <Button
                onClick={() => setEditingExercise('new')}
                variant="outline"
                size="sm"
                data-testid="button-add-exercise-editor"
              >
                <Plus className="w-4 h-4 mr-1" />
                Ekle
              </Button>
            </div>
            {exercisesLoading ? (
              <Card className="p-4 text-center text-muted-foreground">
                Yükleniyor...
              </Card>
            ) : Array.isArray(exercises) && exercises.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {exercises
                  .filter((exercise: any) => {
                    const isCSharp = exerciseLanguageTab === 'csharp' && !exercise.category?.startsWith('py_');
                    const isPython = exerciseLanguageTab === 'python' && exercise.category?.startsWith('py_');
                    const matchesSearch = exercise.title?.toLowerCase().includes(searchExercise.toLowerCase()) ||
                      exercise.category?.toLowerCase().includes(searchExercise.toLowerCase());
                    return (isCSharp || isPython) && matchesSearch;
                  })
                  .map((exercise: any) => {
                    const convertedEx = {
                      ...exercise,
                      instructions: typeof exercise.instructions === 'string' ? JSON.parse(exercise.instructions) : exercise.instructions || [],
                      hints: typeof exercise.hints === 'string' ? JSON.parse(exercise.hints) : exercise.hints || [],
                      testCases: typeof exercise.testCases === 'string' ? JSON.parse(exercise.testCases) : exercise.testCases || [],
                      status: exercise.status || 'in_progress' as const,
                    };
                    return (
                    <Card key={exercise.id} className="p-4 flex flex-col">
                      <div className="space-y-3 flex-1">
                        <div>
                          <h3 className="font-bold text-base">{exercise.title}</h3>
                          <p className="text-xs text-muted-foreground mt-1">{exercise.description}</p>
                        </div>
                        <div className="flex gap-2 flex-wrap">
                          <Badge variant="outline" className="text-xs">{exercise.category}</Badge>
                          <Badge variant="outline" className="text-xs">{exercise.difficulty}</Badge>
                        </div>
                      </div>
                      <div className="flex gap-2 pt-3 border-t">
                        <Button 
                          variant="outline"
                          size="sm"
                          className="flex-1"
                          onClick={() => setEditingExercise(convertedEx)}
                          data-testid={`button-edit-exercise-${exercise.id}`}
                        >
                          <Edit2 className="w-4 h-4 mr-1" />
                          Düzenle
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-destructive hover:text-destructive"
                          onClick={() => handleDeleteExercise(exercise.id)}
                          data-testid={`button-delete-exercise-${exercise.id}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </Card>
                  );
                  })}
              </div>
            ) : (
              <Card className="p-4 text-center text-muted-foreground">
                Henüz egzersiz yok
              </Card>
            )}
          </div>
        </div>
      )}

      {/* Edit Exercise Modal */}
      <ExerciseEditModal
        exercise={editingExercise}
        open={!!editingExercise}
        onClose={() => setEditingExercise(null)}
        onSave={handleSaveExercise}
      />
    </>
  );
}
