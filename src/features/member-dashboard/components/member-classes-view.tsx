import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockMemberClassesDetail } from "../data/mock-member-data";

export function MemberClassesView() {
  const classes = mockMemberClassesDetail;
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Próxima clase</CardTitle>
          <CardDescription>Tu siguiente clase reservada</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="font-medium text-foreground">{classes.nextClass}</p>
          <p className="text-sm text-muted-foreground">{classes.time} · {classes.room}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Clases reservadas</CardTitle>
          <CardDescription>Próximas clases en tu agenda</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {classes.upcoming.map((c, i) => (
              <li key={i} className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border px-3 py-2 text-sm">
                <div>
                  <span className="font-medium text-foreground">{c.name}</span>
                  <span className="ml-2 text-muted-foreground">{c.date} {c.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground">{c.coach} · {c.room}</span>
                  {c.booked && <Badge variant="default">Reservada</Badge>}
                </div>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Clases disponibles</CardTitle>
          <CardDescription>Horarios y reservas</CardDescription>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {classes.available.map((c, i) => (
              <li key={i} className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border px-3 py-2 text-sm">
                <div>
                  <span className="font-medium text-foreground">{c.name}</span>
                  <span className="ml-2 text-muted-foreground">{c.date} {c.time}</span>
                </div>
                <span className="text-muted-foreground">{c.coach} · {c.room}</span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
