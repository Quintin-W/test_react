import { useEffect, useState } from 'react';
import { fetchUsers } from '../services/userService';
import type { User, UserQuery } from '../types/user';

interface UseUserListParams {
  query: UserQuery;
  page: number;
  pageSize: number;
}

export function useUserList({ query, page, pageSize }: UseUserListParams) {
  const [users, setUsers] = useState<User[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    setLoading(true);

    void fetchUsers({ query, page, pageSize }).then((result) => {
      if (!active) {
        return;
      }

      setUsers(result.list);
      setTotal(result.total);
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [page, pageSize, query]);

  return {
    users,
    total,
    loading,
  };
}
