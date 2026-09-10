import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토']
const FIRST_WEEKDAY = 2 // 2026년 9월 1일 = 화요일
const DAYS_IN_MONTH = 30

const MATCHES = {
  2: { date: '2026.09.02', stadium: '잠실종합운동장', home: 'LG', homeScore: 5, away: '두산', awayScore: 1 },
  11: { date: '2026.09.11', stadium: '잠실종합운동장', home: 'LG', homeScore: 3, away: 'KT', awayScore: 4 },
  18: { date: '2026.09.18', stadium: '수원 KT위즈파크', home: 'KT', homeScore: 2, away: 'LG', awayScore: 6 },
  21: { date: '2026.09.21', stadium: '잠실종합운동장', home: 'LG', homeScore: 1, away: 'SSG', awayScore: 1 },
}

const WIN_RATES = [
  { name: '삼성 라이온즈', rate: 100 },
  { name: 'KIA 타이거즈', rate: 100 },
  { name: '두산 베어스', rate: 80 },
  { name: '한화 이글스', rate: 60 },
  { name: 'SSG 랜더스', rate: 50 },
  { name: 'KT 위즈', rate: 0 },
  { name: 'NC 다이노스', rate: 0 },
  { name: '롯데 자이언츠', rate: null },
  { name: '키움 히어로즈', rate: null },
]

function CalendarTab() {
  const [selectedDay, setSelectedDay] = useState(2)

  const blanks = Array.from({ length: FIRST_WEEKDAY })
  const days = Array.from({ length: DAYS_IN_MONTH }, (_, i) => i + 1)
  const match = MATCHES[selectedDay]

  return (
    <div className="px-5 pt-5">
      <p className="text-center text-sm font-bold text-gray-800">2026년 9월</p>

      <div className="mt-3 grid grid-cols-7 gap-y-3 text-center">
        {WEEKDAYS.map((w) => (
          <span key={w} className="text-xs font-medium text-gray-400">
            {w}
          </span>
        ))}

        {blanks.map((_, i) => (
          <span key={`b-${i}`} />
        ))}

        {days.map((day) => {
          const hasRecord = Boolean(MATCHES[day])
          const isSelected = day === selectedDay
          return (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className="flex flex-col items-center gap-0.5"
            >
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full text-sm ${
                  isSelected ? 'bg-red-600 font-bold text-white' : 'text-gray-700'
                }`}
              >
                {day}
              </span>
              <span className={`h-1 w-1 rounded-full ${hasRecord ? 'bg-red-500' : 'bg-transparent'}`} />
            </button>
          )
        })}
      </div>

      <div className="mt-6">
        {match ? (
          <div className="rounded-2xl bg-white p-4 shadow-sm">
            <p className="text-xs text-gray-400">
              {match.date} · {match.stadium}
            </p>
            <div className="mt-3 flex items-center justify-center gap-4 text-2xl font-extrabold text-gray-900">
              <span>{match.home}</span>
              <span>{match.homeScore}</span>
              <span className="text-sm font-medium text-gray-400">vs</span>
              <span>{match.awayScore}</span>
              <span>{match.away}</span>
            </div>
          </div>
        ) : (
          <p className="text-center text-sm text-gray-400">직관 기록이 없는 날짜예요.</p>
        )}
      </div>
    </div>
  )
}

function WinRateTab() {
  return (
    <div className="px-5 pt-5">
      <div className="flex gap-4">
        <div className="flex-1">
          <p className="mb-1 text-xs text-gray-400">년도</p>
          <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 outline-none">
            <option>전체</option>
            <option>2026</option>
            <option>2025</option>
          </select>
        </div>
        <div className="flex-1">
          <p className="mb-1 text-xs text-gray-400">구단</p>
          <select className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 outline-none">
            <option>전체</option>
            {WIN_RATES.map((t) => (
              <option key={t.name}>{t.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-4 divide-y divide-gray-100 rounded-2xl bg-white shadow-sm">
        {WIN_RATES.map((t) => (
          <div key={t.name} className="flex items-center justify-between px-4 py-3.5">
            <span className="text-sm text-gray-800">{t.name}</span>
            <span className="text-sm font-semibold text-gray-900">
              {t.rate === null ? '--%' : `${t.rate}%`}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function RecordStatus() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('calendar')

  return (
    <div className="min-h-screen max-w-md mx-auto bg-gray-50 pb-10">
      <header className="flex items-center gap-3 bg-white px-4 py-4">
        <button onClick={() => navigate('/home')} aria-label="뒤로 가기">
          <ChevronLeft className="h-6 w-6 text-gray-700" />
        </button>
        <h1 className="text-base font-bold text-gray-900">기록 현황</h1>
      </header>

      <div className="mx-5 mt-4 grid grid-cols-2 rounded-lg bg-gray-200 p-1 text-sm font-medium">
        <button
          onClick={() => setTab('calendar')}
          className={`rounded-md py-2 transition ${
            tab === 'calendar' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'
          }`}
        >
          캘린더
        </button>
        <button
          onClick={() => setTab('winrate')}
          className={`rounded-md py-2 transition ${
            tab === 'winrate' ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'
          }`}
        >
          구단별 승률
        </button>
      </div>

      {tab === 'calendar' ? <CalendarTab /> : <WinRateTab />}
    </div>
  )
}

export default RecordStatus
