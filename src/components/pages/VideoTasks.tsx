export function VideoTasks() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-slate-900 mb-6">视频任务</h1>
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="px-6 py-4 font-semibold text-slate-600">任务名称</th>
              <th className="px-6 py-4 font-semibold text-slate-600">状态</th>
              <th className="px-6 py-4 font-semibold text-slate-600">创建时间</th>
              <th className="px-6 py-4 font-semibold text-slate-600">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            <tr>
              <td className="px-6 py-4 text-slate-500 italic" colSpan={4}>
                暂无正在进行的任务
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
