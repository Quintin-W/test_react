# 用户搜索列表页

一个 React + Vite + TypeScript 入门案例，演示本地 mock 请求、搜索筛选、分页、loading 状态和详情弹窗。

## 安装与启动

```bash
npm install
npm run dev -- --host 127.0.0.1 --port 5175
```

启动后访问 `http://127.0.0.1:5175/`。

## 结构说明

- `src/pages/HomePage.tsx`：页面容器，管理查询条件、页码、选中用户和弹窗开关。
- `src/components/users/`：搜索表单、用户表格、分页条、详情弹窗等展示组件。
- `src/hooks/useUserList.ts`：列表数据 Hook，负责发起模拟请求并维护 loading、list、total。
- `src/services/userService.ts`：本地 mock 请求层，负责筛选和分页。
- `src/mocks/users.ts`：模拟用户数据。
