import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// 页面标题映射配置
const PAGE_TITLES: Record<string, string> = {
  // 首页
  '/': '植慧 - 智能植物养护助手',
  '/home': '植慧 - 智能植物养护助手',
  
  // 植物管理
  '/plant': '我的植物 - 植慧',
  '/plant/list': '我的植物 - 植慧',
  '/plant/add': '添加植物 - 植慧',
  '/plant/edit': '编辑植物 - 植慧',
  '/plant/detail': '植物详情 - 植慧',
  
  // 养护管理
  '/care': '养护管理 - 植慧',
  '/care/add': '添加养护任务 - 植慧',
  '/care/edit': '编辑养护任务 - 植慧',
  '/care/record': '养护记录 - 植慧',
  '/care/reminder': '养护提醒 - 植慧',
  '/care/stats': '养护统计 - 植慧',
  
  // AI功能
  '/ai': 'AI助手 - 植慧',
  '/ai/chat': 'AI聊天 - 植慧',
  '/ai/recognition': '植物识别 - 植慧',
  '/ai/generate': '图片生成 - 植慧',
  '/ai/diagnosis': '健康诊断 - 植慧',
  
  // 用户中心
  '/user': '个人中心 - 植慧',
  '/user/profile': '个人资料 - 植慧',
  '/user/settings': '应用设置 - 植慧',
  '/user/login': '用户登录 - 植慧',
  '/user/register': '用户注册 - 植慧',
  
  // 错误页面
  '/error/404': '页面未找到 - 植慧',
  '/error/500': '服务器错误 - 植慧',
};

// 动态标题生成规则
const getDynamicTitle = (pathname: string): string => {
  // 处理带参数的路径
  if (pathname.includes('/plant/detail/')) {
    return '植物详情 - 植慧';
  }
  if (pathname.includes('/plant/edit/')) {
    return '编辑植物 - 植慧';
  }
  if (pathname.includes('/care/edit/')) {
    return '编辑养护任务 - 植慧';
  }
  
  // 默认返回配置的标题
  return PAGE_TITLES[pathname] || '植慧 - 智能植物养护助手';
};

/**
 * useTitle Hook
 * 根据当前路由动态设置页面标题
 * 
 * @param customTitle - 可选的自定义标题，会覆盖默认标题
 */
export const useTitle = (customTitle?: string) => {
  const location = useLocation();
  
  useEffect(() => {
    // 如果有自定义标题，优先使用自定义标题
    if (customTitle) {
      document.title = customTitle;
      return;
    }
    
    // 否则根据当前路径生成标题
    const title = getDynamicTitle(location.pathname);
    document.title = title;
  }, [location.pathname, customTitle]);
};

/**
 * 设置页面标题的工具函数
 * 可以在组件外部直接调用
 * 
 * @param title - 要设置的标题
 */
export const setPageTitle = (title: string) => {
  document.title = title;
};

/**
 * 重置页面标题为默认标题
 */
export const resetPageTitle = () => {
  document.title = '植慧 - 智能植物养护助手';
};

export default useTitle;
