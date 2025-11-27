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

  const handleSubmit = () => {
    if (!username.trim()) {
      setError('Lütfen bir kullanıcı adı girin');
      return;
    }
    if (onLanguagesSubmit) {
      const selected: ('csharp' | 'python')[] = [];
      if (languages.csharp) selected.push('csharp');
      if (languages.python) selected.push('python');
      if (selected.length === 0) {
        setError('Lütfen en az bir dil seçin');
        return;
      }
      onLanguagesSubmit(selected);
      localStorage.setItem('languages', JSON.stringify(selected));
    }
    onSubmit(username.trim());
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
          >
            Başla
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
