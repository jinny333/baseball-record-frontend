export const TEAMS = [
  { id: 'doosan', name: '두산 베어스', short: '두산', bg: 'bg-slate-800', text: 'text-white' },
  { id: 'lg', name: 'LG 트윈스', short: 'LG', bg: 'bg-red-600', text: 'text-white' },
  { id: 'kiwoom', name: '키움 히어로즈', short: '키움', bg: 'bg-red-900', text: 'text-white' },
  { id: 'kt', name: 'KT 위즈', short: 'KT', bg: 'bg-black', text: 'text-white' },
  { id: 'ssg', name: 'SSG 랜더스', short: 'SSG', bg: 'bg-red-700', text: 'text-white' },
  { id: 'hanwha', name: '한화 이글스', short: '한화', bg: 'bg-orange-500', text: 'text-white' },
  { id: 'lotte', name: '롯데 자이언츠', short: '롯데', bg: 'bg-blue-900', text: 'text-white' },
  { id: 'nc', name: 'NC 다이노스', short: 'NC', bg: 'bg-sky-700', text: 'text-white' },
  { id: 'kia', name: 'KIA 타이거즈', short: 'KIA', bg: 'bg-rose-700', text: 'text-white' },
  { id: 'samsung', name: '삼성 라이온즈', short: '삼성', bg: 'bg-blue-600', text: 'text-white' },
]

export function getTeamById(id) {
  return TEAMS.find((t) => t.id === id)
}
