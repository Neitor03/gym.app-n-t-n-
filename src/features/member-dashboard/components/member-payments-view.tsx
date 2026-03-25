import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockMemberPaymentDetail } from "../data/mock-member-data";

const statusVariant: Record<string, "default" | "secondary" | "destructive"> = {
  paid: "default",
  pending: "secondary",
  overdue: "destructive",
  failed: "destructive",
};

function PaymentStatusLabel({ status }: { status: string }) {
  if (status === "paid") return <>Pagado</>;
  if (status === "pending") return <>Pendiente</>;
  if (status === "overdue") return <>Vencido</>;
  return <>Fallido</>;
}

export function MemberPaymentsView() {
  const payments = mockMemberPaymentDetail;
  const hasPending = payments.pending.length > 0;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Resumen de pagos</CardTitle>
          <CardDescription>Membresía y cargos adicionales</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Último pago de membresía</span>
            <span className="font-medium text-foreground">
              {payments.lastPayment} · {payments.amount}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Próximo pago de membresía</span>
            <span className="font-medium text-foreground">{payments.nextDue}</span>
          </div>
          {hasPending && (
            <p className="pt-2 text-xs text-muted-foreground">
              Tienes cargos adicionales pendientes que podrás pagar en recepción o con tarjetas virtuales.
            </p>
          )}
        </CardContent>
      </Card>

      {hasPending && (
        <Card>
          <CardHeader>
            <CardTitle>Por pagar</CardTitle>
            <CardDescription>Cargos extra asociados a tu cuenta</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm">
              {payments.pending.map((entry, i) => (
                <li
                  key={i}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border px-3 py-2"
                >
                  <div>
                    <span className="font-medium text-foreground">{entry.description}</span>
                    <span className="ml-2 text-muted-foreground">{entry.date}</span>
                    {entry.dueDate && (
                      <p className="text-xs text-muted-foreground">{entry.dueDate}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-foreground">{entry.amount}</span>
                    <Badge variant={statusVariant[entry.status] ?? "secondary"}>
                      <PaymentStatusLabel status={entry.status} />
                    </Badge>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Historial de pagos</CardTitle>
          <CardDescription>Pagos realizados de membresía y extras</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3 text-sm">
            {payments.history.map((entry, i) => (
              <li
                key={i}
                className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border px-3 py-2"
              >
                <div>
                  <span className="font-medium text-foreground">{entry.description}</span>
                  <span className="ml-2 text-muted-foreground">{entry.date}</span>
                  <p className="text-xs text-muted-foreground">
                    {entry.type === "membership" ? "Membresía" : "Cargo extra"}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-medium text-foreground">{entry.amount}</span>
                  <Badge variant={statusVariant[entry.status] ?? "secondary"}>
                    <PaymentStatusLabel status={entry.status} />
                  </Badge>
                </div>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
