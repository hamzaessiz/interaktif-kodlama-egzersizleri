import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface UsernameModalProps {
  open: boolean;
  onSubmit: (username: string) => void;
  onLanguagesSubmit?: (languages: ('csharp' | 'python')[]) => void;
}

export default function UsernameModal({ open, onSubmit, onLanguagesSubmit }: UsernameModalProps) {
  const [username, setUsername] = useState('');
  const [languages, setLanguages] = useState({ csharp: true, python: true });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    if (!username.trim()) {
      setError('Lütfen bir kullanıcı adı girin');
      return;
    }
    
    const selected: ('csharp' | 'python')[] = [];
    if (languages.csharp) selected.push('csharp');
    if (languages.python) selected.push('python');
    if (selected.length === 0) {
      setError('Lütfen en az bir dil seçin');
      return;
    }

    setIsLoading(true);
    try {
      const endpoint = localStorage.getItem('userId') ? '/api/auth/login' : '/api/auth/register';
      
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), languages: selected })
      });
      
      if (!response.ok) {
        const data = await response.json();
        setError(data.error || 'Kayıt/giriş başarısız');
        setIsLoading(false);
        return;
      }

      const user = await response.json();
      localStorage.setItem('userId', user.id);
      localStorage.setItem('username', username.trim());
      localStorage.setItem('languages', JSON.stringify(selected));
      
      if (onLanguagesSubmit) {
        onLanguagesSubmit(selected);
      }
      onSubmit(username.trim());
    } catch (err) {
      setError('Bağlantı hatası');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Hoş Geldiniz!</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="username">Kullanıcı Adı</Label>
            <Input
              id="username"
              placeholder="Adınız veya takma adınız..."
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
            <Label>Dil Seçimi</Label>
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={languages.csharp}
                  onChange={(e) => setLanguages({...languages, csharp: e.target.checked})}
                  data-testid="checkbox-csharp"
                />
                <span className="text-sm">C#</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={languages.python}
                  onChange={(e) => setLanguages({...languages, python: e.target.checked})}
                  data-testid="checkbox-python"
                />
                <span className="text-sm">Python</span>
              </label>
            </div>
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <Button
            onClick={handleSubmit}
            className="w-full"
            data-testid="button-set-username"
            disabled={isLoading}
          >
            {isLoading ? 'Kaydediliyor...' : 'Başla'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
