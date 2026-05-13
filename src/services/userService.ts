import { mockUsers } from '../mocks/users';
import type { UserListParams, UserListResult } from '../types/user';

const MOCK_DELAY = 420;

export function fetchUsers({ query, page, pageSize }: UserListParams): Promise<UserListResult> {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      const keyword = query.name.trim().toLowerCase();
      const filtered = mockUsers.filter((user) => {
        const matchedName = keyword ? user.name.toLowerCase().includes(keyword) : true;
        const matchedStatus = query.status === 'all' ? true : user.status === query.status;

        return matchedName && matchedStatus;
      });

      const start = (page - 1) * pageSize;
      const list = filtered.slice(start, start + pageSize);

      resolve({
        list,
        total: filtered.length,
      });
    }, MOCK_DELAY);
  });
}
