import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ImagePlus, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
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

const IMAGE_BUCKET = "seminar-images";
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

function Apply() {
  const navigate = useNavigate();
  const imageInputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", title: "", summary: "" });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!imageFile) {
      setPreviewUrl(null);
      return;
    }

    const objectUrl = URL.createObjectURL(imageFile);
    setPreviewUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [imageFile]);

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    if (!file) {
      setImageFile(null);
      return;
    }

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      toast.error("JPG, PNG, WEBP, GIF 이미지만 업로드할 수 있습니다.");
      e.target.value = "";
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      toast.error("이미지는 5MB 이하만 업로드할 수 있습니다.");
      e.target.value = "";
      return;
    }

    setImageFile(file);
  }

  function clearImage() {
    setImageFile(null);
    if (imageInputRef.current) {
      imageInputRef.current.value = "";
    }
  }

  function getImagePath(file: File) {
    const ext =
      file.name
        .split(".")
        .pop()
        ?.toLowerCase()
        .replace(/[^a-z0-9]/g, "") || "jpg";
    return `${crypto.randomUUID()}.${ext}`;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "입력을 확인하세요");
      return;
    }
    setLoading(true);
    let image_path: string | null = null;

    if (imageFile) {
      image_path = getImagePath(imageFile);
      const { error: uploadError } = await supabase.storage
        .from(IMAGE_BUCKET)
        .upload(image_path, imageFile, {
          cacheControl: "3600",
          contentType: imageFile.type,
          upsert: false,
        });

      if (uploadError) {
        setLoading(false);
        toast.error("이미지 업로드 실패: " + uploadError.message);
        return;
      }
    }

    const { error } = await supabase.from("seminars").insert({ ...parsed.data, image_path });
    setLoading(false);
    if (error) {
      if (image_path) {
        await supabase.storage.from(IMAGE_BUCKET).remove([image_path]);
      }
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
            <Field label="대표 이미지">
              <div className="rounded-lg border border-dashed border-border bg-secondary/40 p-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  {previewUrl ? (
                    <img
                      src={previewUrl}
                      alt="업로드 이미지 미리보기"
                      className="h-32 w-full rounded-md object-cover sm:w-44"
                    />
                  ) : (
                    <div className="flex h-32 w-full items-center justify-center rounded-md bg-background text-muted-foreground sm:w-44">
                      <ImagePlus className="h-8 w-8" aria-hidden="true" />
                    </div>
                  )}
                  <div className="flex-1 space-y-3">
                    <Input
                      ref={imageInputRef}
                      type="file"
                      accept={ALLOWED_IMAGE_TYPES.join(",")}
                      onChange={handleImageChange}
                      disabled={loading}
                    />
                    <p className="text-xs text-muted-foreground">
                      JPG, PNG, WEBP, GIF 형식 · 최대 5MB
                    </p>
                    {imageFile && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={clearImage}
                        disabled={loading}
                      >
                        <X className="mr-1 h-4 w-4" /> 이미지 제거
                      </Button>
                    )}
                  </div>
                </div>
              </div>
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
