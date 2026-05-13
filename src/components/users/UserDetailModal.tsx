import { useEffect } from 'react';
import type { User } from '../../types/user';
import { userStatusLabel } from './UserTable';

interface UserDetailModalProps {
  user: User | null;
  open: boolean;
  onClose: () => void;
}

export function UserDetailModal({ user, open, onClose }: UserDetailModalProps) {
  useEffect(() => {
    if (!open) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, open]);

  if (!open || !user) {
    return null;
  }

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <section
        className="user-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="user-detail-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <p className="eyebrow">User Detail</p>
            <h2 id="user-detail-title">{user.name}</h2>
          </div>
          <button className="icon-button" type="button" aria-label="关闭详情弹窗" onClick={onClose}>
            ×
          </button>
        </div>
        <dl className="detail-grid">
          <div>
            <dt>状态</dt>
            <dd>{userStatusLabel[user.status]}</dd>
          </div>
          <div>
            <dt>角色</dt>
            <dd>{user.role}</dd>
          </div>
          <div>
            <dt>部门</dt>
            <dd>{user.department}</dd>
          </div>
          <div>
            <dt>城市</dt>
            <dd>{user.city}</dd>
          </div>
          <div>
            <dt>邮箱</dt>
            <dd>{user.email}</dd>
          </div>
          <div>
            <dt>电话</dt>
            <dd>{user.phone}</dd>
          </div>
          <div>
            <dt>用户编号</dt>
            <dd>{user.id}</dd>
          </div>
          <div>
            <dt>入职日期</dt>
            <dd>{user.joinedAt}</dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
