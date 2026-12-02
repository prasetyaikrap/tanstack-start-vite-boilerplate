import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import AdminLayout from "@/components/layouts/admin-layout";
import { useAppGroup } from "@/hooks/useAppGroup";
import { useRouteLayout } from "@/hooks/useRouteLayout";
import { AuthProvider } from "@/providers/authentications";

export const Route = createFileRoute("/_app")({
  beforeLoad: async ({ location }) => {
    const authProvider = new AuthProvider();
    const { authenticated } = await authProvider.check({ resource: "app" });

    if (!authenticated) {
      throw redirect({
        to: "/",
        search: {
          // Use the current location to power a redirect after login
          // (Do not use `router.state.resolvedLocation` as it can
          // potentially lag behind the actual current location)
          redirect: location.href,
        },
      });
    }

    const user = await authProvider.getIdentity();

    if (!user) {
      throw redirect({
        to: "/login",
        search: {
          redirect: location.href,
        },
      });
    }

    return {
      authState: {
        isAuthenticated: true,
        user,
      },
    };
  },
  component: RouteComponent,
});

function RouteComponent() {
  const appGroup = useAppGroup();
  const layout = useRouteLayout();

  if (layout === "fullscreen") return <Outlet />;

  return (
    <AdminLayout group={appGroup}>
      <Outlet />
    </AdminLayout>
  );
}
