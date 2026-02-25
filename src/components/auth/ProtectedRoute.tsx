import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { Loader2 } from "lucide-react";

declare const __DEV_BYPASS_AUTH__: boolean;

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
}

export const ProtectedRoute = ({ children, requireAdmin = false }: ProtectedRouteProps) => {
  const { user, loading, isAdmin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (__DEV_BYPASS_AUTH__) return;
    if (!loading) {
      if (!user) {
        navigate("/auth");
        return;
      }

      if (requireAdmin && !isAdmin) {
        navigate("/");
        return;
      }
    }
  }, [user, loading, isAdmin, requireAdmin, navigate]);

  if (__DEV_BYPASS_AUTH__) {
    return <>{children}</>;
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Authentifizierung prüfen...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  if (requireAdmin && !isAdmin) {
    return null;
  }

  return <>{children}</>;
};
