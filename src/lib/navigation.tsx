import { Link as RouterLink, useLocation as routerLocation, useNavigate as routerNavigate, useParams as routerParams } from '@tanstack/react-router'
import { useCallback, useMemo, type ReactNode, type MouseEventHandler } from 'react'

// Thin adapter preserves imported feature calls while TanStack owns all routing.
export function Link({ to, children, className, title, onClick }: { to: string; children?: ReactNode; className?: string | undefined; title?: string | undefined; onClick?: MouseEventHandler<HTMLAnchorElement>; end?: boolean }) {
  return <RouterLink to={to} {...(className !== undefined ? { className } : {})} {...(title !== undefined ? { title } : {})} {...(onClick ? { onClick } : {})}>{children}</RouterLink>
}
export const NavLink = Link
export function useLocation() { return routerLocation() }
export function useNavigate() {
  const navigate = routerNavigate()
  return useCallback((to: string, options?: { replace?: boolean }) => navigate({ href: to, replace: options?.replace ?? false }), [navigate])
}
export function useParams() { return routerParams({ strict: false }) as { id?: string } }
export function useSearchParams() {
  const location = routerLocation()
  const navigate = routerNavigate()
  const params = useMemo(() => new URLSearchParams(location.searchStr), [location.searchStr])
  const set = useCallback((value: URLSearchParams | Record<string, string>, options?: { replace?: boolean }) => {
    const text = new URLSearchParams(value).toString()
    void navigate({ href: `${location.pathname}${text ? `?${text}` : ''}`, replace: options?.replace ?? false })
  }, [navigate, location.pathname])
  return [params, set] as const
}
