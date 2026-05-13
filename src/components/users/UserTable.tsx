import type { User, UserStatus } from '../../types/user';

interface UserTableProps {
  users: User[];
  loading: boolean;
  onRowClick: (user: User) => void;
}

export const userStatusLabel: Record<UserStatus, string> = {
  active: '启用',
  pending: '待审核',
  inactive: '停用',
};

export function UserTable({ users, loading, onRowClick }: UserTableProps) {
  if (loading) {
    return (
      <div className="loading-panel loading-panel-compact">
        <div className="loading-dot" />
        <p>正在加载用户数据...</p>
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="empty-state">
        <h3>暂无匹配用户</h3>
        <p>可以调整姓名或状态条件后重新搜索。</p>
      </div>
    );
  }

  return (
    <div className="table-shell user-table-shell">
      <table className="user-table">
        <thead>
          <tr>
            <th>姓名</th>
            <th>状态</th>
            <th>角色</th>
            <th>部门</th>
            <th>城市</th>
            <th>入职日期</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr
              key={user.id}
              onClick={() => onRowClick(user)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  onRowClick(user);
                }
              }}
              tabIndex={0}
            >
              <td>
                <strong>{user.name}</strong>
                <span>{user.email}</span>
              </td>
              <td>
                <span className={`user-status user-status-${user.status}`}>
                  {userStatusLabel[user.status]}
                </span>
              </td>
              <td>{user.role}</td>
              <td>{user.department}</td>
              <td>{user.city}</td>
              <td>{user.joinedAt}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
