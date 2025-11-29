import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { AlertCircle } from 'lucide-react';

interface LoginPageProps {
  onSubmit: (username: string, languages: ('csharp' | 'python')[]) => void;
}

export default function LoginPage({ onSubmit }: LoginPageProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [languages, setLanguages] = useState({ csharp: true, python: true });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isNewUser, setIsNewUser] = useState(false);

  const handleSubmit = async () => {
    if (!username.trim()) {
      setError('Lütfen bir kullanıcı adı girin');
      return;
    }
    if (!password.trim()) {
      setError('Lütfen bir şifre girin');
      return;
    }
    
    const selected: ('csharp' | 'python')[] = [];
    if (isNewUser) {
      // Kayıt esnasında seçilen dilleri kullan
      if (languages.csharp) selected.push('csharp');
      if (languages.python) selected.push('python');
      if (selected.length === 0) {
        setError('Lütfen en az bir dil seçin');
        return;
      }
    } else {
      // Giriş esnasında tüm dilleri default kullan
      selected.push('csharp', 'python');
    }

    setIsLoading(true);
    try {
      const endpoint = isNewUser ? '/api/auth/register' : '/api/auth/login';
      
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password: password.trim(), languages: selected })
      });
      
      if (!response.ok) {
        const data = await response.json();
        setError(data.error || (isNewUser ? 'Kayıt başarısız' : 'Giriş başarısız'));
        setIsLoading(false);
        return;
      }

      const user = await response.json();
      // Clear old visitor data for new user
      localStorage.removeItem('visitorId');
      // Create new visitor ID for this user session
      const generateId = () => {
        if (typeof crypto !== 'undefined' && crypto.randomUUID) {
          return crypto.randomUUID();
        }
        return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      };
      const newVisitorId = generateId();
      localStorage.setItem('visitorId', newVisitorId);
      localStorage.setItem('userId', user.id);
      localStorage.setItem('username', username.trim());
      localStorage.setItem('isAdmin', user.isAdmin ? 'true' : 'false');
      localStorage.setItem('isMasterAdmin', user.isMasterAdmin ? 'true' : 'false');
      localStorage.setItem('languages', JSON.stringify(selected));
      
      onSubmit(username.trim(), selected);
    } catch (err) {
      setError('Bağlantı hatası');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1">
          <div className="w-12 h-12 rounded-md bg-primary flex items-center justify-center mb-2">
            <span className="text-primary-foreground font-bold text-lg">✦</span>
          </div>
          <CardTitle className="text-2xl">İnteraktif Eğitim</CardTitle>
          <CardDescription>
            {isNewUser ? 'Yeni hesap oluşturun' : 'Hoş geldiniz'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Tab switch */}
          <div className="flex gap-2 bg-muted p-1 rounded-lg">
            <Button
              variant={!isNewUser ? 'default' : 'ghost'}
              size="sm"
              className="flex-1"
              onClick={() => {
                setIsNewUser(false);
                setError('');
              }}
              data-testid="tab-login"
            >
              Giriş
            </Button>
            <Button
              variant={isNewUser ? 'default' : 'ghost'}
              size="sm"
              className="flex-1"
              onClick={() => {
                setIsNewUser(true);
                setError('');
              }}
              data-testid="tab-register"
            >
              Kayıt
            </Button>
          </div>

          {/* Form */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Kullanıcı Adı</Label>
              <Input
                id="username"
                placeholder={isNewUser ? "İstediğiniz adı girin" : "Kullanıcı adınız"}
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setError('');
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSubmit();
                }}
                data-testid="input-username"
                autoFocus
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Şifre</Label>
              <Input
                id="password"
                type="password"
                placeholder={isNewUser ? "İstediğiniz şifreyi girin" : "Şifreniz"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError('');
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSubmit();
                }}
                data-testid="input-password"
              />
            </div>

            {/* Language selection - only for registration */}
            {isNewUser && (
              <div className="space-y-3">
                <Label>Dil Seçimi</Label>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="csharp"
                      checked={languages.csharp}
                      onCheckedChange={(checked) =>
                        setLanguages({ ...languages, csharp: !!checked })
                      }
                      data-testid="checkbox-csharp"
                    />
                    <Label htmlFor="csharp" className="font-normal cursor-pointer">
                      C#
                    </Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="python"
                      checked={languages.python}
                      onCheckedChange={(checked) =>
                        setLanguages({ ...languages, python: !!checked })
                      }
                      data-testid="checkbox-python"
                    />
                    <Label htmlFor="python" className="font-normal cursor-pointer">
                      Python
                    </Label>
                  </div>
                </div>
              </div>
            )}

            {/* Error message */}
            {error && (
              <div className="flex gap-2 p-3 bg-destructive/10 text-destructive rounded-md text-sm">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Submit button */}
            <Button
              onClick={handleSubmit}
              className="w-full"
              data-testid="button-submit-auth"
              disabled={isLoading}
              size="lg"
            >
              {isLoading ? (
                <>
                  {isNewUser ? 'Kaydediliyor...' : 'Giriş yapılıyor...'}
                </>
              ) : (
                <>{isNewUser ? 'Hesap Oluştur' : 'Giriş Yap'}</>
              )}
            </Button>
          </div>

        </CardContent>
      </Card>
    </div>
  );
}
