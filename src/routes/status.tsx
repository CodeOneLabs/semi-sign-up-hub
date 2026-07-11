import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/status")({
  head: () => ({
    meta: [
      { title: "신청 현황 · Seminar Hub" },
      { name: "description", content: "접수된 세미나 신청과 승인 결과를 확인합니다." },
    ],
  }),
  component: Status,
});

type Seminar = {
  id: string;
  name: string;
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

function Status() {
  const [items, setItems] = useState<Seminar[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    supabase
      .from("seminars")
      .select("id,name,title,summary,image_path,status,created_at")
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        setItems((data ?? []) as Seminar[]);
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-6 py-12">
        <h1 className="font-display text-4xl">신청 현황</h1>
        <p className="mt-2 text-muted-foreground">접수된 모든 세미나 신청과 처리 결과입니다.</p>

        <div className="mt-8 space-y-3">
          {loading ? (
            <p className="text-muted-foreground">불러오는 중...</p>
          ) : items.length === 0 ? (
            <Card className="p-10 text-center text-muted-foreground">
              아직 신청된 세미나가 없습니다.
            </Card>
          ) : (
            items.map((s) => {
              const m = STATUS_META[s.status];
              const imageUrl = s.image_path
                ? supabase.storage.from(IMAGE_BUCKET).getPublicUrl(s.image_path).data.publicUrl
                : null;

              return (
                <Card key={s.id} className="p-5">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <h3 className="font-display text-xl leading-tight">{s.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {s.name} · {new Date(s.created_at).toLocaleDateString("ko-KR")}
                      </p>
                      {s.summary && (
                        <p className="mt-3 text-sm leading-relaxed text-foreground/80">
                          {s.summary}
                        </p>
                      )}
                      {imageUrl && (
                        <img
                          src={imageUrl}
                          alt={`${s.title} 대표 이미지`}
                          className="mt-4 h-40 w-full rounded-lg border border-border object-cover sm:w-72"
                        />
                      )}
                    </div>
                    <Badge variant="outline" className={m.className}>
                      {m.label}
                    </Badge>
                  </div>
                </Card>
              );
            })
          )}
        </div>
      </main>
    </div>
  );
}
