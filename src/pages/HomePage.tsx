import { useState } from 'react';
import { PaginationBar } from '../components/users/PaginationBar';
import { SearchForm } from '../components/users/SearchForm';
import { UserDetailModal } from '../components/users/UserDetailModal';
import { UserTable } from '../components/users/UserTable';
import { useUserList } from '../hooks/useUserList';
import type { User, UserQuery } from '../types/user';

const defaultQuery: UserQuery = {
  name: '',
  status: 'all',
};

const pageSize = 5;

export function HomePage() {
  const [formValue, setFormValue] = useState<UserQuery>(defaultQuery);
  const [query, setQuery] = useState<UserQuery>(defaultQuery);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const { users, total, loading } = useUserList({
    query,
    page: currentPage,
    pageSize,
  });

  function handleSearch() {
    setQuery(formValue);
    setCurrentPage(1);
  }

  function handleReset() {
    setFormValue(defaultQuery);
    setQuery(defaultQuery);
    setCurrentPage(1);
  }

  function handleOpenDetail(user: User) {
    setSelectedUser(user);
    setDetailOpen(true);
  }

  function handleCloseDetail() {
    setDetailOpen(false);
  }

  return (
    <div className="page-stack user-list-page">
      <section className="content-section page-title-section">
        <p className="eyebrow">React Architecture Case</p>
        <h2>用户搜索列表页</h2>
        <p>
          一个适合作为 React 前端架构入门案例的小模块：本地 mock 请求、搜索筛选、分页、
          loading 和详情弹窗都放在清晰的组件边界里。
        </p>
      </section>

      <section className="content-section">
        <div className="section-heading">
          <p className="eyebrow">Search</p>
          <h2>搜索区域</h2>
        </div>
        <SearchForm
          value={formValue}
          onChange={setFormValue}
          onSearch={handleSearch}
          onReset={handleReset}
        />
      </section>

      <section className="content-section">
        <div className="table-section-header">
          <div>
            <p className="eyebrow">User List</p>
            <h2>列表区域</h2>
          </div>
          <span>{loading ? '请求中...' : `当前展示 ${users.length} 条`}</span>
        </div>
        <UserTable users={users} loading={loading} onRowClick={handleOpenDetail} />
        <PaginationBar
          currentPage={currentPage}
          pageSize={pageSize}
          total={total}
          onPageChange={setCurrentPage}
        />
      </section>

      <section className="content-section notes-section">
        <div className="section-heading">
          <p className="eyebrow">Architecture Notes</p>
          <h2>说明区域</h2>
        </div>
        <div className="notes-grid">
          <article>
            <h3>组件拆分</h3>
            <p>
              页面容器负责组合模块；SearchForm、UserTable、PaginationBar 和
              UserDetailModal 都是展示组件，只接收 props 并触发回调。
            </p>
          </article>
          <article>
            <h3>状态归属</h3>
            <p>
              查询表单值、已提交查询条件、当前页码、选中用户和弹窗开关都放在页面容器中，
              方便统一管理页面级交互。
            </p>
          </article>
          <article>
            <h3>请求分层</h3>
            <p>
              useUserList 调用 userService，service 读取本地 mock 数据并模拟异步请求；
              列表组件不直接处理请求逻辑。
            </p>
          </article>
        </div>
      </section>

      <UserDetailModal user={selectedUser} open={detailOpen} onClose={handleCloseDetail} />
    </div>
  );
}
