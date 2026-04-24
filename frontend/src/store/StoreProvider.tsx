'use client';

import { Provider } from 'react-redux';
import { store } from './index';
import { useEffect } from 'react';
import { restoreUser } from './slices/authSlice';

export default function StoreProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Hydrate user info from localStorage on mount
    const userInfoString = localStorage.getItem('userInfo');
    if (userInfoString) {
      try {
        const userInfo = JSON.parse(userInfoString);
        store.dispatch(restoreUser(userInfo));
      } catch (e) {
        console.error('Failed to parse userInfo', e);
      }
    }
  }, []);

  return <Provider store={store}>{children}</Provider>;
}
