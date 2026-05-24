import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'

import { useAuth } from '@/app/providers/auth.provider'
import { APP_ROUTES } from '@/app/router/route-object.type'
import { Button, Card, CardContent, CardHeader, CardTitle, FormField, Input } from '@/shared/ui'

type LocationState = {
  from?: string
}

export default function LoginPage() {
  const { t } = useTranslation('login')
  const navigate = useNavigate()
  const location = useLocation()
  const { isAuthenticated, login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const fromPath = (location.state as LocationState | null)?.from || APP_ROUTES.root.path

  if (isAuthenticated) {
    return <Navigate replace to={fromPath} />
  }

  const handleSubmit = () => {
    const normalizedEmail = email.trim()
    const normalizedPassword = password.trim()
    if (!normalizedEmail || !normalizedPassword) {
      return
    }

    const displayName = normalizedEmail.split('@')[0] || normalizedEmail
    const localToken = `local-auth-token:${normalizedEmail}`

    login(localToken, [], [], {
      id: normalizedEmail,
      name: displayName,
      email: normalizedEmail,
      role: null,
      profilePhotoPath: null,
      profilePhotoUrl: null,
    })
    navigate(fromPath, { replace: true })
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-4 sm:p-8">
      <Card className="w-full max-w-2xl rounded-2xl border border-border bg-card shadow-sm">
        <CardHeader className="space-y-1">
          <CardTitle className="font-[var(--font-sans)] text-2xl font-extrabold">
            {t('title')}
          </CardTitle>
          <p className="text-sm text-muted-foreground">{t('description')}</p>
        </CardHeader>

        <CardContent className="space-y-5">
          <div className="grid grid-cols-1 gap-4">
            <FormField htmlFor="auth-email" label={t('email')}>
              <Input
                id="auth-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder={t('emailPlaceholder')}
              />
            </FormField>

            <FormField htmlFor="auth-password" label={t('password')}>
              <Input
                id="auth-password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder={t('passwordPlaceholder')}
              />
            </FormField>
          </div>

          <div className="flex justify-end">
            <Button
              type="button"
              onClick={handleSubmit}
              disabled={!email.trim() || !password.trim()}
            >
              {t('submit')}
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  )
}
