import { ERROR_MESSAGES } from '@/constants/errorMsg';
import { useContext } from 'react';

export const useCustomContext = ({ context, hookName }) => {
  const customContext = useContext(context);

  if (!customContext) throw new Error(ERROR_MESSAGES.HOOKS.OUTSIDE_PROVIDER(hookName));

  return customContext;
};
