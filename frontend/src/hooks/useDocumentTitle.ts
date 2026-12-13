import { useEffect } from 'react';

const APP_NAME = 'CareerTrack Pro';

/**
 * Updates the browser tab title for the active route.
 */
export function useDocumentTitle(pageTitle: string): void {
  useEffect(() => {
    document.title = pageTitle ? `${pageTitle} | ${APP_NAME}` : APP_NAME;
  }, [pageTitle]);
}

