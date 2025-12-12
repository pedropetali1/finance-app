"use server";

import { createClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

const transactionSchema = z.object({
  title: z.string().min(1, "O título é obrigatório"),
  amount: z.coerce.number().min(0.01, "O valor deve ser maior que zero"),
  type: z.enum(["income", "expense"]),
});

export async function addTransaction(formData: FormData) {
  const supabase = await createClient();

  // 1. Pegamos os dados direto do formulário HTML
  const title = formData.get("title") as string;
  const amount = parseFloat(formData.get("amount") as string);
  const type = formData.get("type") as string;
  const category = formData.get("category") as string;

  // 2. Enviamos para o Supabase
  const { error } = await supabase.from("transactions").insert({
    title,
    amount,
    type,
    category,
  });

  if (error) {
    console.error(error);
    return; // Em um app real, retornaríamos o erro para mostrar na tela
  }

  // revalidate
  revalidatePath("/");

  // redirect
  redirect("/");
}

export async function updateTransaction(id: number, formData: FormData) {
  const supabase = await createClient();

  // debug
  console.log("--> Iniciando Update ID:", id);

  const rawData = {
    title: formData.get("title"),
    amount: formData.get("amount"),
    type: formData.get("type"),
  };

  const validation = transactionSchema.safeParse(rawData);

  if (!validation.success) {
    console.error("Erro de Validação Zod:", validation.error.flatten().fieldErrors);
    
    return {
      error: true,
      message: validation.error.flatten().fieldErrors,
    };
  }

  const { error } = await supabase
    .from("transactions")
    .update(validation.data)
    .eq("id", id);

  if (error) {
    console.error("Erro no Supabase:", error);
    return { error: true, message: "Erro ao atualizar a transação no banco." };
  }

  revalidatePath("/");
  
  return { error: false, message: "Sucesso!" };
}

export async function deleteTransaction(id: number) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("transactions")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("Erro ao deletar:", error);
    return { error: false, message: "Erro ao excluir transação." };
  }

  // Atualiza a lista na tela
  revalidatePath("/");
}