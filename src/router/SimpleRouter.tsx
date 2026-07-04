import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';

type RouterContextValue = {
  pathname: string;
  navigate: (to: string, options?: { replace?: boolean }) => void;
};

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  to: string;
  replace?: boolean;
};

const RouterContext = createContext<RouterContextValue | null>(null);

function getCurrentPath() {
  return window.location.pathname || '/';
}

function isModifiedEvent(event: MouseEvent<HTMLAnchorElement>) {
  return event.metaKey || event.altKey || event.ctrlKey || event.shiftKey;
}

function isExternalUrl(to: string) {
  return /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(to);
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [pathname, setPathname] = useState(getCurrentPath);

  const navigate = useCallback((to: string, options?: { replace?: boolean }) => {
    if (isExternalUrl(to)) {
      window.location.href = to;
      return;
    }

    const nextUrl = new URL(to, window.location.origin);
    const currentUrl = new URL(window.location.href);

    if (
      nextUrl.pathname === currentUrl.pathname &&
      nextUrl.search === currentUrl.search &&
      nextUrl.hash === currentUrl.hash
    ) {
      return;
    }

    if (options?.replace) {
      window.history.replaceState({}, '', nextUrl);
    } else {
      window.history.pushState({}, '', nextUrl);
    }

    setPathname(getCurrentPath());
  }, []);

  useEffect(() => {
    const handlePopState = () => setPathname(getCurrentPath());
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const value = useMemo(() => ({ pathname, navigate }), [navigate, pathname]);

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function usePathname() {
  const context = useContext(RouterContext);

  if (!context) {
    throw new Error('usePathname must be used within RouterProvider');
  }

  return context.pathname;
}

export function Link({ to, onClick, replace, target, children, ...props }: LinkProps) {
  const context = useContext(RouterContext);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);

    if (
      !context ||
      event.defaultPrevented ||
      event.button !== 0 ||
      isModifiedEvent(event) ||
      target && target !== '_self' ||
      isExternalUrl(to)
    ) {
      return;
    }

    event.preventDefault();
    context.navigate(to, { replace });
  };

  return (
    <a href={to} onClick={handleClick} target={target} {...props}>
      {children}
    </a>
  );
}
