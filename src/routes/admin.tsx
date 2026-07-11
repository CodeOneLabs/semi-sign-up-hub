import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, useCallback } from "react";
import { SiteHeader } from "@/components/site-header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { toast } from "sonner";
import { Check, X, RotateCcw } from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "관리자 · Seminar Hub" },
      { name: "description", content: "세미나 신청을 승인하거나 반려합니다." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Admin,
});

type Seminar = {
  id: string;
  name: string;
  email: string;
  title: string;
  summary: string;
  image_path: string | null;
  status: "pending" | "approved" | "rejected";
  created_at: string;
};

const IMAGE_BUCKET = "seminar-images";

const STATUS_META: Record<Seminar["status"], { label: string; className: string }> = {
  pending: { label: "검토중", className: "bg-secondary text-secondary-foreground" },
  approved: { label: "승인", className: "bg-primary/15 text-primary border-primary/30" },
  rejected: {
    label: "반려",
    className: "bg-destructive/10 text-destructive border-destructive/30",
  },
};

function Admin() {
  const { user, isAdmin, loading: authLoading } = useAuth();
  const [items, setItems] = useState<Seminar[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const { data } = await supabase
      .from("seminars")
      .select("id,name,email,title,summary,image_path,status,created_at")
      .order("created_at", { ascending: false });
    setItems((data ?? []) as Seminar[]);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (isAdmin) load();
  }, [isAdmin, load]);

  async function setStatus(id: string, status: Seminar["status"]) {
    const prev = items;
    setItems(items.map((s) => (s.id === id ? { ...s, status } : s)));
    const { error } = await supabase.from("seminars").update({ status }).eq("id", id);
    if (error) {
      setItems(prev);
      toast.error("상태 변경 실패: " + error.message);
    } else {
      toast.success(`상태가 "${STATUS_META[status].label}"로 변경되었습니다.`);
    }
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background">
        <SiteHeader />
        <main className="mx-auto max-w-3xl px-6 py-12 text-muted-foreground">불러오는 중...</main>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <SiteHeader />
        <main className="mx-auto max-w-md px-6 py-16 text-center">
          <h1 className="font-display text-3xl">관리자 로그인 필요</h1>
          <p className="mt-2 text-muted-foreground">이 화면은 관리자만 접근 가능합니다.</p>
          <Link to="/auth">
            <Button className="mt-6">로그인 / 회원가입</Button>
          </Link>
        </main>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-background">
        <SiteHeader />
        <main className="mx-auto max-w-md px-6 py-16 text-center">
          <h1 className="font-display text-3xl">권한 없음</h1>
          <p className="mt-2 text-muted-foreground">
            관리자 권한이 필요합니다. 첫 번째 가입자에게만 자동 부여됩니다.
          </p>
        </main>
      </div>
    );
  }

  const pending = items.filter((s) => s.status === "pending");
  const decided = items.filter((s) => s.status !== "pending");

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-6 py-12">
        <h1 className="font-display text-4xl">관리자</h1>
        <p className="mt-2 text-muted-foreground">신청된 세미나를 승인하거나 반려하세요.</p>

        <section className="mt-10">
          <h2 className="font-display text-2xl">검토 대기 · {pending.length}</h2>
          <div className="mt-4 space-y-3">
            {loading ? (
              <p className="text-muted-foreground">불러오는 중...</p>
            ) : pending.length === 0 ? (
              <Card className="p-8 text-center text-muted-foreground">
                대기 중인 신청이 없습니다.
              </Card>
            ) : (
              pending.map((s) => <AdminCard key={s.id} s={s} onSet={setStatus} />)
            )}
          </div>
        </section>

        {decided.length > 0 && (
          <section className="mt-12">
            <h2 className="font-display text-2xl">처리 완료 · {decided.length}</h2>
            <div className="mt-4 space-y-3">
              {decided.map((s) => (
                <AdminCard key={s.id} s={s} onSet={setStatus} />
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

function AdminCard({
  s,
  onSet,
}: {
  s: Seminar;
  onSet: (id: string, status: Seminar["status"]) => void;
}) {
  const m = STATUS_META[s.status];
  const imageUrl = s.image_path
    ? supabase.storage.from(IMAGE_BUCKET).getPublicUrl(s.image_path).data.publicUrl
    : null;

  return (
    <Card className="p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-display text-xl leading-tight">{s.title}</h3>
            <Badge variant="outline" className={m.className}>
              {m.label}
            </Badge>
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            {s.name} · {s.email} · {new Date(s.created_at).toLocaleDateString("ko-KR")}
          </p>
          {s.summary && (
            <p className="mt-3 text-sm leading-relaxed text-foreground/80">{s.summary}</p>
          )}
          {imageUrl && (
            <a href={imageUrl} target="_blank" rel="noreferrer" className="mt-4 block w-fit">
              <img
                src={imageUrl}
                alt={`${s.title} 대표 이미지`}
                className="h-36 w-56 rounded-lg border border-border object-cover transition-opacity hover:opacity-90"
              />
            </a>
          )}
        </div>
        <div className="flex gap-2">
          {s.status === "pending" ? (
            <>
              <Button size="sm" onClick={() => onSet(s.id, "approved")}>
                <Check className="mr-1 h-4 w-4" /> 승인
              </Button>
              <Button size="sm" variant="outline" onClick={() => onSet(s.id, "rejected")}>
                <X className="mr-1 h-4 w-4" /> 반려
              </Button>
            </>
          ) : (
            <Button size="sm" variant="ghost" onClick={() => onSet(s.id, "pending")}>
              <RotateCcw className="mr-1 h-4 w-4" /> 되돌리기
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
