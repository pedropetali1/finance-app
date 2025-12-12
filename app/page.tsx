import { createClient } from "@/utils/supabase/server";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import AddTransactionForm from "@/components/add-transaction-form";
import EditTransactionDialog from "@/components/edit-transaction-dialog";
import DeleteTransactionButton from "@/components/delete-transaction-button";
import { UserNav } from "@/components/user-nav"; // <--- 1. Importe o menu
import { redirect } from "next/navigation";

export default async function Dashboard() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: transactions, error } = await supabase
    .from("transactions")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error(error);
    return <div>Erro ao carregar transações.</div>;
  }

  // --- Calculations (Same as before) ---
  const totalIncome = transactions
    ?.filter((t) => t.type === "income")
    .reduce((acc, curr) => acc + curr.amount, 0) ?? 0;

  const totalExpense = transactions
    ?.filter((t) => t.type === "expense")
    .reduce((acc, curr) => acc + curr.amount, 0) ?? 0;

  const balance = totalIncome - totalExpense;

  const formatMoney = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  }

  return (
    <main className="max-w-4xl mx-auto p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Minhas Finanças</h1>
        <UserNav email={user.email} />
      </div>

      {/* SUMMARY CARDS (Same as before) */}
      <div className="grid gap-4 md:grid-cols-3 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Saldo Total</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${balance < 0 ? 'text-red-500' : 'text-black'}`}>
              {formatMoney(balance)}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-green-600">Receitas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {formatMoney(totalIncome)}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-red-600">Despesas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {formatMoney(totalExpense)}
            </div>
          </CardContent>
        </Card>
      </div>

      <AddTransactionForm />

      <h2 className="text-xl font-semibold mb-4 mt-8">Histórico Recente</h2>
      
      {/* --- UPDATED LIST SECTION --- */}
      <div className="space-y-4">
        {transactions?.map((transaction) => (
          <Card key={transaction.id} className="flex items-center justify-between p-4">
            
            {/* Left Side: Title & Date */}
            <div>
              <p className="font-medium">{transaction.title}</p>
              <p className="text-xs text-gray-500">
                {new Date(transaction.created_at).toLocaleDateString("pt-BR")}
              </p>
            </div>
            
            {/* Right Side: Amount & Edit Button */}
            <div className="flex items-center gap-2"> {/* gap-2 fica melhor visualmente */}
          
                <div className={`font-bold mr-2 ${
                  transaction.type === 'expense' ? 'text-red-500' : 'text-green-500'
                }`}>
                  {transaction.type === 'expense' ? '-' : '+'} 
                  {formatMoney(transaction.amount)}
                </div>

                {/* Botão de Editar */}
                <EditTransactionDialog transaction={transaction} />
                
                {/* 2. ADICIONE O BOTÃO DE EXCLUIR AQUI */}
                <DeleteTransactionButton id={transaction.id} />

            </div>

          </Card>
        ))}
      </div>
    </main>
  );
}