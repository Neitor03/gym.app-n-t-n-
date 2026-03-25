import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { PaymentSummary } from "@/types/member";

function formatDate(value: string | undefined): string {
  if (!value) return "—";
  try {
    return new Date(value).toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return "—";
  }
}

function formatMoney(amount: number | undefined, currency: string): string {
  if (amount == null) return "—";
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency,
  }).format(amount);
}

interface PaymentSummarySectionProps {
  data: PaymentSummary;
}

export function PaymentSummarySection({ data }: PaymentSummarySectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Pagos</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            Último pago
          </p>
          <p className="text-lg font-medium">
            {formatDate(data.lastPaymentAt)}
          </p>
          {data.lastAmount != null && (
            <p className="text-sm text-muted-foreground">
              {formatMoney(data.lastAmount, data.currency)}
            </p>
          )}
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            Próximo pago
          </p>
          <p className="text-lg font-medium">
            {formatDate(data.nextPaymentAt)}
          </p>
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground">
            Pendiente
          </p>
          <p className="text-lg font-semibold">
            {formatMoney(data.pendingAmount, data.currency)}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
