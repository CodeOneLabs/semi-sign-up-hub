import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { Card } from "@/components/ui/card";
import { ArrowRight, ClipboardList, ShieldCheck, ListChecks } from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-6 py-16">
        <section className="max-w-2xl">
          <p className="text-sm uppercase tracking-widest text-primary">Seminar Hub</p>
          <h1 className="mt-3 font-display text-5xl leading-tight md:text-6xl">
            함께 배우는 <em className="text-primary not-italic">세미나</em>,
            <br />간단하게 신청하고 관리하세요.
          </h1>
          <p className="mt-5 text-lg text-muted-foreground">
            발표하고 싶은 주제를 등록하면 관리자가 검토 후 승인합니다.
            누구나 신청 현황을 확인할 수 있어요.
          </p>
        </section>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          <TileLink
            to="/apply"
            icon={<ClipboardList className="h-5 w-5" />}
            title="신청하기"
            desc="주제와 요약을 입력해 세미나를 제안하세요."
          />
          <TileLink
            to="/status"
            icon={<ListChecks className="h-5 w-5" />}
            title="신청 현황"
            desc="접수된 세미나와 승인 결과를 확인합니다."
          />
          <TileLink
            to="/admin"
            icon={<ShieldCheck className="h-5 w-5" />}
            title="관리자"
            desc="신청 건을 승인하거나 반려합니다."
          />
        </div>
      </main>
    </div>
  );
}

function TileLink({
  to,
  icon,
  title,
  desc,
}: {
  to: string;
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <Link to={to} className="group">
      <Card className="h-full border-border/70 bg-card p-6 transition-all hover:border-primary/50 hover:shadow-md">
        <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 text-primary">
          {icon}
        </div>
        <h3 className="mt-5 font-display text-2xl">{title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
        <div className="mt-6 flex items-center gap-1 text-sm text-primary">
          바로가기 <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </div>
      </Card>
    </Link>
  );
}
