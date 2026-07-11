import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { SiteHeader } from "@/components/site-header";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/apply")({
  head: () => ({
    meta: [
      { title: "세미나 신청 · Seminar Hub" },
      { name: "description", content: "세미나 주제와 요약을 입력해 신청하세요." },
    ],
  }),
  component: Apply,
});

const schema = z.object({
  name: z.string().trim().min(1, "이름을 입력하세요").max(50),
  email: z.string().trim().email("올바른 이메일을 입력하세요").max(255),
  title: z.string().trim().min(1, "제목을 입력하세요").max(120),
  summary: z.string().trim().max(1000).default(""),
});

function Apply() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", title: "", summary: "" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "입력을 확인하세요");
      return;
    }
    setLoading(true);
    const { error } = await supabase.from("seminars").insert(parsed.data);
    setLoading(false);
    if (error) {
      toast.error("신청 실패: " + error.message);
      return;
    }
    toast.success("세미나가 신청되었습니다. 관리자 검토를 기다려주세요.");
    navigate({ to: "/status" });
  }

  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-2xl px-6 py-12">
        <h1 className="font-display text-4xl">세미나 신청</h1>
        <p className="mt-2 text-muted-foreground">
          간단히 정보를 입력하면 관리자가 검토 후 승인 또는 반려합니다.
        </p>

        <Card className="mt-8 p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="이름">
                <Input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="홍길동"
                  maxLength={50}
                  required
                />
              </Field>
              <Field label="이메일">
                <Input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="email@example.com"
                  maxLength={255}
                  required
                />
              </Field>
            </div>
            <Field label="세미나 제목">
              <Input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="발표 제목을 입력하세요"
                maxLength={120}
                required
              />
            </Field>
            <Field label="세미나 요약">
              <Textarea
                value={form.summary}
                onChange={(e) => setForm({ ...form, summary: e.target.value })}
                placeholder="발표할 내용을 간략히 소개해주세요"
                rows={6}
                maxLength={1000}
              />
            </Field>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "신청 중..." : "세미나 신청하기"}
            </Button>
          </form>
        </Card>
      </main>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-sm font-medium">{label}</Label>
      {children}
    </div>
  );
}
