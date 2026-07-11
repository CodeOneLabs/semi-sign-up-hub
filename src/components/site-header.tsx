import { Link } from "@tanstack/react-router";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  const { user, isAdmin } = useAuth();

  return (
    <header className="border-b border-border/60 bg-background/80 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="inline-block h-6 w-6 rounded-full bg-primary" />
          <span className="font-display text-xl">Seminar Hub</span>
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          <Link
            to="/apply"
            className="rounded-md px-3 py-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground"
            activeProps={{ className: "rounded-md px-3 py-1.5 bg-secondary text-foreground" }}
          >
            신청
          </Link>
          <Link
            to="/status"
            className="rounded-md px-3 py-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground"
            activeProps={{ className: "rounded-md px-3 py-1.5 bg-secondary text-foreground" }}
          >
            현황
          </Link>
          <Link
            to="/admin"
            className="rounded-md px-3 py-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground"
            activeProps={{ className: "rounded-md px-3 py-1.5 bg-secondary text-foreground" }}
          >
            관리
          </Link>
          {user ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => supabase.auth.signOut()}
              className="ml-2"
            >
              {isAdmin ? "관리자 " : ""}로그아웃
            </Button>
          ) : (
            <Link to="/auth" className="ml-2">
              <Button size="sm" variant="outline">로그인</Button>
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
