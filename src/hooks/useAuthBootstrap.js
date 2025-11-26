import { useEffect, useState } from 'react';
import { storage } from '../utils/storage';
import { USER_ROLES } from '../constants/config';

export function useAuthBootstrap() {
  const [initialRoute, setInitialRoute] = useState('Login');
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const bootstrap = async () => {
      try {
        const [token, role] = await Promise.all([
          storage.getToken(),
          storage.getUserRole(),
        ]);

        if (token && role && isMounted) {
          if (role === USER_ROLES.TEACHER) {
            setInitialRoute('TeacherHome');
          } else if (role === USER_ROLES.STUDENT) {
            setInitialRoute('StudentHome');
          } else {
            setInitialRoute('Login');
          }
        }
      } catch {
        setInitialRoute('Login');
      } finally {
        if (isMounted) {
          setIsReady(true);
        }
      }
    };

    bootstrap();

    return () => {
      isMounted = false;
    };
  }, []);

  return { initialRoute, isReady };
}

