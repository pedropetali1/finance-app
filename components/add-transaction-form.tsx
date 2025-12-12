"use client";

import { addTransaction } from "@/app/actions"; // Importamos a função do servidor
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useRef } from "react";

export default function AddTransactionForm() {
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle>Nova Transação</CardTitle>
      </CardHeader>
      <CardContent>
        {/* A prop ACTION recebe a função do servidor diretamente */}
        <form
          action={async (formData) => {
            await addTransaction(formData);
            formRef.current?.reset(); // Limpa o formulário após enviar
          }}
          ref={formRef}
          className="grid gap-4 md:grid-cols-5 items-end"
        >
          {/* Título */}
          <div className="md:col-span-2 space-y-2">
            <Label htmlFor="title">Título</Label>
            <Input name="title" id="title" placeholder="Ex: Almoço" required />
          </div>

          {/* Valor */}
          <div className="space-y-2">
            <Label htmlFor="amount">Valor (R$)</Label>
            <Input name="amount" id="amount" type="number" step="0.01" placeholder="0.00" required />
          </div>

          {/* Tipo (Select nativo estilizado para simplificar) */}
          <div className="space-y-2">
            <Label htmlFor="type">Tipo</Label>
            <select
              name="type"
              id="type"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <option value="expense">Despesa (-)</option>
              <option value="income">Receita (+)</option>
            </select>
          </div>
          
          {/* Categoria (Escondido por enquanto ou fixo para testar) */}
          <input type="hidden" name="category" value="Geral" />

          <Button type="submit">Adicionar</Button>
        </form>
      </CardContent>
    </Card>
  );
}