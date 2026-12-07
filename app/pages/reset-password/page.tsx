"use client"

import { Suspense, useState } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { FormError, FormSuccess } from "@/components/ui-components"
import { SiteLayout } from "@/components/site-layout"
import AuthService from "@/app/Services/authService"
import { Eye, EyeOff, Loader2 } from "lucide-react"
import "../../globals.css"

function ResetPasswordForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const token = searchParams.get("token")
  const tokenError = searchParams.get("error")

  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isPending, setIsPending] = useState(false)
  const [error, setError] = useState<string | undefined>(
    tokenError ? "El enlace de recuperación es inválido o ha expirado." : undefined
  )
  const [success, setSuccess] = useState<string | undefined>(undefined)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(undefined)
    setSuccess(undefined)

    if (!token) {
      setError("Token de recuperación no encontrado.")
      return
    }
    if (newPassword.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres.")
      return
    }
    if (newPassword !== confirmPassword) {
      setError("Las contraseñas no coinciden.")
      return
    }

    setIsPending(true)
    try {
      await AuthService.resetPassword(newPassword, token)
      setSuccess("Tu contraseña ha sido restablecida correctamente.")
      setTimeout(() => {
        router.push("/pages/login")
      }, 1500)
    } catch (err: any) {
      setError(err?.message || "No se pudo restablecer la contraseña.")
    } finally {
      setIsPending(false)
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto auth-card">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold text-primary">Restablecer contraseña</CardTitle>
        <CardDescription>Ingresa tu nueva contraseña para acceder a EduEvents</CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="newPassword">Nueva contraseña</Label>
            <div className="relative">
              <Input
                id="newPassword"
                type={showPassword ? "text" : "password"}
                className="auth-input pr-10"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                disabled={isPending || !token}
                required
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirmar nueva contraseña</Label>
            <Input
              id="confirmPassword"
              type={showPassword ? "text" : "password"}
              className="auth-input"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={isPending || !token}
              required
            />
          </div>

          <FormError message={error} />
          <FormSuccess message={success} />
        </CardContent>
        <CardFooter className="flex flex-col space-y-4">
          <Button className="w-full auth-button" type="submit" disabled={isPending || !token}>
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Actualizando...
              </>
            ) : (
              "Restablecer contraseña"
            )}
          </Button>
          <div className="text-center text-sm">
            <Link href="/pages/login" className="text-primary hover:underline font-medium">
              Volver al inicio de sesión
            </Link>
          </div>
        </CardFooter>
      </form>
    </Card>
  )
}

export default function ResetPasswordPage() {
  return (
    <SiteLayout>
      <div className="py-16 bg-gradient-to-b from-red-50 to-white">
        <div className="container px-4 mx-auto">
          <Suspense fallback={<div className="text-center py-8">Cargando...</div>}>
            <ResetPasswordForm />
          </Suspense>
        </div>
      </div>
    </SiteLayout>
  )
}
