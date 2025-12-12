"use client"

import { useActionState } from "react";
import { login, signup } from "@/app/login/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";
import { Loader2 } from "lucide-react"; // Ícone de loading (já vem no lucide-react do next)

const initialState: { error: string | null; success: string | null } = {
  error: null,
  success: null,
};

export function AuthForm() {
  const [isLoginMode, setIsLoginMode] = useState(true);

  const actionToUse = isLoginMode ? login : signup;
  const [state, formAction, isPending] = useActionState(actionToUse, initialState);

  return (
    <>
      <CardHeader>
        <CardTitle>{isLoginMode ? "Entrar" : "Criar conta"}</CardTitle>
        <CardDescription>
          {isLoginMode
            ? "Insira suas credenciais para acessar sua conta."
            : "Crie uma nova conta para começar a gerenciar suas finanças."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" required placeholder="m@exemplo.com" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Senha</Label>
            <Input id="password" name="password" type="password" required />
          </div>

          {state?.error && (
            <Alert variant="destructive">
              <AlertTitle>Erro</AlertTitle>
              <AlertDescription>{state.error}</AlertDescription>
            </Alert>
          )}

          {state?.success && (
            <Alert className="border-green-500 text-green-600">
              <AlertTitle>Sucesso!</AlertTitle>
              <AlertDescription>{state.success}</AlertDescription>
            </Alert>
          )}

          <Button type="submit" className="w-full" disabled={isPending}>
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Processando...
              </>
            ) : isLoginMode ? (
              "Entrar"
            ) : (
              "Cadastrar"
            )}
          </Button>
        </form>

        <div className="mt-4 text-center text-sm">
          <button
            type="button"
            onClick={() => {
                setIsLoginMode(!isLoginMode);
                // Limpa mensagens ao trocar de aba (opcional, mas recomendado)
            }}
            className="underline text-blue-600 hover:text-blue-800"
          >
            {isLoginMode
              ? "Não tem uma conta? Cadastre-se"
              : "Já tem conta? Faça login"}
          </button>
        </div>
      </CardContent>
    </>
  )
}