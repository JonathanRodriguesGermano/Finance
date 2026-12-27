"use client";

import { Button } from "@/app/_components/ui/button";
import UpsertTransactionDialog from "@/app/_components/upsert-transaction-dialog";
import { TransactionDto } from "@/app/_data/transaction-dto";
import { cn } from "cn";
import { PencilIcon } from "lucide-react";
import { useState } from "react";

interface EditTransactionButtonProps {
  transaction: TransactionDto;
  className?: string;
}

const EditTransactionButton = ({
  transaction,
  className,
}: EditTransactionButtonProps) => {
  const [dialogIsOpen, setDialogIsOpen] = useState(false);

  return (
    <>
      <Button
        variant="ghost"
        size="icon"
        className={cn("text-muted-foreground", className)}
        aria-label={`Editar ${transaction.name}`}
        onClick={() => setDialogIsOpen(true)}
      >
        <PencilIcon />
      </Button>
      <UpsertTransactionDialog
        isOpen={dialogIsOpen}
        setIsOpen={setDialogIsOpen}
        defaultValues={{
          ...transaction,
          amount: transaction.amount,
        }}
        transactionId={transaction.id}
      />
    </>
  );
};

export default EditTransactionButton;
