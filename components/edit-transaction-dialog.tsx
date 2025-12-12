"use client";

import { updateTransaction } from "@/app/actions"; // The server action we refactored
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog"; // Assuming you have shadcn Dialog
import { useState } from "react";
import { Pencil } from "lucide-react"; // Icon for the edit button

// Define the shape of your transaction data
interface Transaction {
  id: number;
  title: string;
  amount: number;
  type: string;
  category: string;
}

export default function EditTransactionDialog({ transaction }: { transaction: Transaction }) {
  const [open, setOpen] = useState(false);

  const updateWithId = updateTransaction.bind(null, transaction.id);

  // Wrapper to handle the update and close the modal
  async function handleSubmit(formData: FormData) {
    await updateWithId(formData);
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <Pencil className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Editar Transação</DialogTitle>
          <DialogDescription />
        </DialogHeader>

        {/* form */}
        <form action={handleSubmit} className="grid gap-4 py-4">
          
          {/* title */}
          <div className="grid gap-2">
            <Label htmlFor="edit-title">Título</Label>
            <Input
              id="edit-title"
              name="title"
              defaultValue={transaction.title} // PRE-FILL DATA
              required
            />
          </div>

          {/* amount */}
          <div className="grid gap-2">
            <Label htmlFor="edit-amount">Valor (R$)</Label>
            <Input
              id="edit-amount"
              name="amount"
              type="number"
              step="0.01"
              defaultValue={transaction.amount} // PRE-FILL DATA
              required
            />
          </div>

          {/* type */}
          <div className="grid gap-2">
            <Label htmlFor="edit-type">Tipo</Label>
            <select
              name="type"
              id="edit-type"
              defaultValue={transaction.type} // PRE-FILL SELECTION
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <option value="expense">Despesa (-)</option>
              <option value="income">Receita (+)</option>
            </select>
          </div>

          {/* Hidden Category (Maintain existing) */}
          <input type="hidden" name="category" value={transaction.category} />

          <div className="flex justify-end gap-2 mt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancelar
            </Button>
            <Button type="submit">Salvar Alterações</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}