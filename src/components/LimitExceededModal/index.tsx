"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useApiKey } from "@/stores/ApiKeyState";
import { AlertTriangle } from "lucide-react";

export default function LimitExceededModal() {
  const { limitExceeded, limitMessage, resetLimit } = useApiKey();

  return (
    <AlertDialog open={limitExceeded} onOpenChange={() => resetLimit()}>
      <AlertDialogContent className="max-w-md">
        <AlertDialogHeader className="flex flex-row items-center gap-3 text-center sm:text-left">
          <div className="flex items-center justify-center w-12 h-12 rounded-full bg-warning-100 dark:bg-warning-900">
            <AlertTriangle className="w-6 h-6 text-warning-600 dark:text-warning-300" />
          </div>
          <AlertDialogTitle className="text-xl">
            Limite de Requisições Atingido
          </AlertDialogTitle>
        </AlertDialogHeader>
        <AlertDialogDescription className="text-base py-2">
          {limitMessage || (
            <>
              Você atingiu o limite gratuito da API Alpha Vantage (5
              requisições por minuto ou 500 por dia).
              <br />
              <br />
              Suas requisições foram pausadas temporariamente.
            </>
          )}
        </AlertDialogDescription>
        <div className="bg-info-50 dark:bg-info-900 rounded-md p-3 text-sm text-info-700 dark:text-info-200">
          <strong>Dica:</strong> Insira uma nova chave de API para continuar
          usando o dashboard.
        </div>
        <AlertDialogFooter>
          <AlertDialogAction>Entendi</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
