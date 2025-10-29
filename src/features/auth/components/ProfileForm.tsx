import { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';
import { Card, CardContent, CardHeader } from '../../../components/ui/Card';

export function ProfileForm() {
  const { user, updateUser, loading } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (user) {
      setName(user.name || '');
      setEmail(user.email || '');
      setAvatarUrl(user.avatar_url || '');
    }
  }, [user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validar campos
    if (!name) {
      setError('El nombre es requerido');
      return;
    }

    // Si se intenta cambiar contraseña
    if (newPassword || confirmPassword) {
      if (newPassword !== confirmPassword) {
        setError('Las contraseñas no coinciden');
        return;
      }

      if (newPassword.length < 6) {
        setError('La nueva contraseña debe tener al menos 6 caracteres');
        return;
      }
    }

    // Preparar datos para actualizar
    const updateData: any = {
      data: {
        name,
        avatar_url: avatarUrl
      }
    };

    if (newPassword) {
      updateData.password = newPassword;
    }

    const { error: updateError } = await updateUser(updateData);

    if (updateError) {
      setError(updateError.message);
      return;
    }

    setSuccess('Perfil actualizado correctamente');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');

    // Limpiar mensaje de éxito después de 3 segundos
    setTimeout(() => setSuccess(''), 3000);
  };

  if (!user) {
    return (
      <div className="text-center py-12">
        <p className="text-[var(--color-text-secondary)]">
          Debes iniciar sesión para ver esta página
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="bg-red-500/10 border border-red-500/50 text-red-400 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-500/10 border border-green-500/50 text-green-400 px-4 py-3 rounded-lg">
          {success}
        </div>
      )}

      {/* Información básica */}
      <Card>
        <CardHeader>
          <h2 className="text-xl font-black text-[var(--color-text-primary)]">
            Información Personal
          </h2>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Avatar */}
          <div className="flex items-center gap-4">
            <img
              src={avatarUrl || user.avatar_url}
              alt={name || user.name}
              className="w-20 h-20 rounded-full border-2 border-[var(--color-base-200)]"
            />
            <div className="flex-1">
              <label htmlFor="avatarUrl" className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
                URL del Avatar
              </label>
              <Input
                id="avatarUrl"
                type="url"
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
                placeholder="https://ejemplo.com/avatar.jpg"
                disabled={loading}
              />
              <p className="text-xs text-[var(--color-text-secondary)] mt-1">
                URL de la imagen de perfil
              </p>
            </div>
          </div>

          <div>
            <label htmlFor="name" className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
              Nombre completo
            </label>
            <Input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Tu nombre"
              disabled={loading}
              required
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
              Email
            </label>
            <Input
              id="email"
              type="email"
              value={email}
              disabled
              className="bg-[var(--color-base-200)] cursor-not-allowed"
            />
            <p className="text-xs text-[var(--color-text-secondary)] mt-1">
              El email no se puede cambiar
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Cambiar contraseña */}
      <Card>
        <CardHeader>
          <h2 className="text-xl font-black text-[var(--color-text-primary)]">
            Cambiar Contraseña
          </h2>
          <p className="text-sm text-[var(--color-text-secondary)]">
            Deja estos campos en blanco si no deseas cambiar tu contraseña
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label htmlFor="newPassword" className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
              Nueva contraseña
            </label>
            <Input
              id="newPassword"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="••••••••"
              disabled={loading}
            />
            <p className="text-xs text-[var(--color-text-secondary)] mt-1">
              Mínimo 6 caracteres
            </p>
          </div>

          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-[var(--color-text-primary)] mb-2">
              Confirmar nueva contraseña
            </label>
            <Input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              disabled={loading}
            />
          </div>
        </CardContent>
      </Card>

      {/* Botones de acción */}
      <div className="flex justify-end gap-4">
        <Button
          type="button"
          variant="outline"
          onClick={() => window.location.href = '/'}
          disabled={loading}
        >
          Cancelar
        </Button>
        <Button
          type="submit"
          variant="primary"
          disabled={loading}
        >
          {loading ? 'Guardando...' : 'Guardar Cambios'}
        </Button>
      </div>
    </form>
  );
}
