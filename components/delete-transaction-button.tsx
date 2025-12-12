"use client";

import { deleteTransaction } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react"; // Ícone de lixeira

export default function DeleteTransactionButton({ id }: { id: number }) {
  
  // O .bind prende o ID à função deleteTransaction
  const deleteWithId = deleteTransaction.bind(null, id);

  return (
    <form
      action={async () => {
        await deleteWithId();
      }}
    >
      <Button 
        variant="ghost" 
        size="icon" 
        className="h-8 w-8 text-muted-foreground hover:text-red-600 hover:bg-red-50"
        title="Excluir transação"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </form>
  );
}