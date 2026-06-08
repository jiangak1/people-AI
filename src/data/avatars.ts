import type { Avatar } from '../types';

export const avatarData: Avatar[] = [
  {
    id: 'tianmei',
    name: '甜美主播',
    desc: '活力自然 | 适合带货',
    tags: ['爆款推荐', '口播清晰'],
    defaultGradient: 'from-[#EEF2FF] to-[#D4C4FF]',
    thumbnailUrl: '/avatars/tianmei/正面.png',
    angles: [
      {
        label: '正面',
        gradient: 'from-[#EEF2FF] to-[#D4C4FF]',
        svg: '<svg class="w-32 h-48 text-[#6C5CE7]/60" viewBox="0 0 100 150" fill="none"><circle cx="50" cy="35" r="22" stroke="currentColor" stroke-width="3" fill="rgba(108,92,231,0.1)"/><path d="M15 140 C15 100, 30 75, 50 75 C70 75, 85 100, 85 140" stroke="currentColor" stroke-width="3" fill="rgba(108,92,231,0.1)"/></svg>',
        imageUrl: '/avatars/tianmei/正面.png',
      },
      {
        label: '左侧',
        gradient: 'from-[#FFF3E0] to-[#FFE0B2]',
        svg: '<svg class="w-32 h-48 text-[#E67E22]/60" viewBox="0 0 100 150" fill="none"><ellipse cx="45" cy="35" rx="18" ry="22" stroke="currentColor" stroke-width="3" fill="rgba(230,126,34,0.1)"/><path d="M10 140 C10 100, 22 75, 45 75 C65 75, 75 100, 75 140" stroke="currentColor" stroke-width="3" fill="rgba(230,126,34,0.1)"/></svg>',
        imageUrl: '/avatars/tianmei/左侧.png',
      },
      {
        label: '右侧',
        gradient: 'from-[#E8F8F5] to-[#B2DFDB]',
        svg: '<svg class="w-32 h-48 text-[#00897B]/60" viewBox="0 0 100 150" fill="none"><ellipse cx="55" cy="35" rx="18" ry="22" stroke="currentColor" stroke-width="3" fill="rgba(0,137,123,0.1)"/><path d="M25 140 C25 100, 35 75, 55 75 C78 75, 90 100, 90 140" stroke="currentColor" stroke-width="3" fill="rgba(0,137,123,0.1)"/></svg>',
        imageUrl: '/avatars/tianmei/右侧.png',
      },
      {
        label: '背面',
        gradient: 'from-[#FCE4EC] to-[#F8BBD0]',
        svg: '<svg class="w-36 h-48 text-[#D81B60]/60" viewBox="0 0 100 150" fill="none"><circle cx="50" cy="30" r="26" stroke="currentColor" stroke-width="3" fill="rgba(216,27,96,0.1)"/><path d="M10 125 C10 88, 22 70, 50 70 C78 70, 90 88, 90 125" stroke="currentColor" stroke-width="3" fill="rgba(216,27,96,0.1)"/><path d="M15 65 L0 52 M85 65 L100 52" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
        imageUrl: '/avatars/tianmei/背面.png',
      },
    ],
  },
  {
    id: 'yujie',
    name: '御姐主播',
    desc: '气质优雅 | 适合美妆',
    tags: ['高级感', '美妆推荐'],
    defaultGradient: 'from-[#FCE4EC] to-[#F48FB1]',
    angles: [
      {
        label: '正面',
        gradient: 'from-[#FCE4EC] to-[#F48FB1]',
        svg: '<svg class="w-32 h-48 text-[#D81B60]/60" viewBox="0 0 100 150" fill="none"><circle cx="50" cy="32" r="24" stroke="currentColor" stroke-width="3" fill="rgba(216,27,96,0.1)"/><path d="M12 140 C12 95, 28 72, 50 72 C72 72, 88 95, 88 140" stroke="currentColor" stroke-width="3" fill="rgba(216,27,96,0.1)"/></svg>',
      },
      {
        label: '左45°',
        gradient: 'from-[#FFF3E0] to-[#FFCC80]',
        svg: '<svg class="w-32 h-48 text-[#E67E22]/60" viewBox="0 0 100 150" fill="none"><ellipse cx="43" cy="32" rx="20" ry="24" stroke="currentColor" stroke-width="3" fill="rgba(230,126,34,0.1)"/><path d="M8 140 C8 95, 20 72, 43 72 C66 72, 78 95, 78 140" stroke="currentColor" stroke-width="3" fill="rgba(230,126,34,0.1)"/></svg>',
      },
      {
        label: '右45°',
        gradient: 'from-[#E8F5E9] to-[#A5D6A7]',
        svg: '<svg class="w-32 h-48 text-[#388E3C]/60" viewBox="0 0 100 150" fill="none"><ellipse cx="57" cy="32" rx="20" ry="24" stroke="currentColor" stroke-width="3" fill="rgba(56,142,60,0.1)"/><path d="M22 140 C22 95, 35 72, 57 72 C80 72, 92 95, 92 140" stroke="currentColor" stroke-width="3" fill="rgba(56,142,60,0.1)"/></svg>',
      },
      {
        label: '半身',
        gradient: 'from-[#E1BEE7] to-[#CE93D8]',
        svg: '<svg class="w-36 h-48 text-[#7B1FA2]/60" viewBox="0 0 100 150" fill="none"><circle cx="50" cy="28" r="28" stroke="currentColor" stroke-width="3" fill="rgba(123,31,162,0.1)"/><path d="M8 120 C8 82, 22 68, 50 68 C78 68, 92 82, 92 120" stroke="currentColor" stroke-width="3" fill="rgba(123,31,162,0.1)"/><path d="M15 60 L0 47 M85 60 L100 47" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
      },
    ],
  },
  {
    id: 'zhengai',
    name: '正太主播',
    desc: '阳光开朗 | 适合潮玩',
    tags: ['活力', '潮玩推荐'],
    defaultGradient: 'from-[#FFF3E0] to-[#FFB74D]',
    angles: [
      {
        label: '正面',
        gradient: 'from-[#FFF3E0] to-[#FFB74D]',
        svg: '<svg class="w-32 h-48 text-[#E65100]/60" viewBox="0 0 100 150" fill="none"><circle cx="50" cy="38" r="20" stroke="currentColor" stroke-width="3" fill="rgba(230,81,0,0.1)"/><path d="M18 140 C18 105, 30 78, 50 78 C70 78, 82 105, 82 140" stroke="currentColor" stroke-width="3" fill="rgba(230,81,0,0.1)"/></svg>',
      },
      {
        label: '左45°',
        gradient: 'from-[#E8F5E9] to-[#81C784]',
        svg: '<svg class="w-32 h-48 text-[#2E7D32]/60" viewBox="0 0 100 150" fill="none"><ellipse cx="44" cy="38" rx="16" ry="20" stroke="currentColor" stroke-width="3" fill="rgba(46,125,50,0.1)"/><path d="M12 140 C12 105, 24 78, 44 78 C64 78, 76 105, 76 140" stroke="currentColor" stroke-width="3" fill="rgba(46,125,50,0.1)"/></svg>',
      },
      {
        label: '右45°',
        gradient: 'from-[#E3F2FD] to-[#64B5F6]',
        svg: '<svg class="w-32 h-48 text-[#1565C0]/60" viewBox="0 0 100 150" fill="none"><ellipse cx="56" cy="38" rx="16" ry="20" stroke="currentColor" stroke-width="3" fill="rgba(21,101,192,0.1)"/><path d="M24 140 C24 105, 36 78, 56 78 C76 78, 88 105, 88 140" stroke="currentColor" stroke-width="3" fill="rgba(21,101,192,0.1)"/></svg>',
      },
      {
        label: '半身',
        gradient: 'from-[#FFCCBC] to-[#FF8A65]',
        svg: '<svg class="w-36 h-48 text-[#BF360C]/60" viewBox="0 0 100 150" fill="none"><circle cx="50" cy="32" r="24" stroke="currentColor" stroke-width="3" fill="rgba(191,54,12,0.1)"/><path d="M12 128 C12 90, 25 72, 50 72 C75 72, 88 90, 88 128" stroke="currentColor" stroke-width="3" fill="rgba(191,54,12,0.1)"/><path d="M18 62 L3 49 M82 62 L97 49" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
      },
    ],
  },
  {
    id: 'zhixin',
    name: '知性主播',
    desc: '温婉大方 | 适合生活',
    tags: ['知性', '生活推荐'],
    defaultGradient: 'from-[#E3F2FD] to-[#64B5F6]',
    angles: [
      {
        label: '正面',
        gradient: 'from-[#E3F2FD] to-[#64B5F6]',
        svg: '<svg class="w-32 h-48 text-[#1565C0]/60" viewBox="0 0 100 150" fill="none"><circle cx="50" cy="34" r="22" stroke="currentColor" stroke-width="3" fill="rgba(21,101,192,0.1)"/><path d="M14 140 C14 98, 28 74, 50 74 C72 74, 86 98, 86 140" stroke="currentColor" stroke-width="3" fill="rgba(21,101,192,0.1)"/></svg>',
      },
      {
        label: '左45°',
        gradient: 'from-[#F3E5F5] to-[#BA68C8]',
        svg: '<svg class="w-32 h-48 text-[#6A1B9A]/60" viewBox="0 0 100 150" fill="none"><ellipse cx="44" cy="34" rx="18" ry="22" stroke="currentColor" stroke-width="3" fill="rgba(106,27,154,0.1)"/><path d="M10 140 C10 98, 22 74, 44 74 C66 74, 78 98, 78 140" stroke="currentColor" stroke-width="3" fill="rgba(106,27,154,0.1)"/></svg>',
      },
      {
        label: '右45°',
        gradient: 'from-[#E0F7FA] to-[#4DD0E1]',
        svg: '<svg class="w-32 h-48 text-[#00838F]/60" viewBox="0 0 100 150" fill="none"><ellipse cx="56" cy="34" rx="18" ry="22" stroke="currentColor" stroke-width="3" fill="rgba(0,131,143,0.1)"/><path d="M22 140 C22 98, 35 74, 56 74 C78 74, 90 98, 90 140" stroke="currentColor" stroke-width="3" fill="rgba(0,131,143,0.1)"/></svg>',
      },
      {
        label: '半身',
        gradient: 'from-[#FFF9C4] to-[#FFD54F]',
        svg: '<svg class="w-36 h-48 text-[#F57F17]/60" viewBox="0 0 100 150" fill="none"><circle cx="50" cy="30" r="26" stroke="currentColor" stroke-width="3" fill="rgba(245,127,23,0.1)"/><path d="M10 126 C10 86, 24 70, 50 70 C76 70, 90 86, 90 126" stroke="currentColor" stroke-width="3" fill="rgba(245,127,23,0.1)"/><path d="M16 60 L1 47 M84 60 L99 47" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
      },
    ],
  },
];
