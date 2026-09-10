import { useNavigate } from 'react-router-dom'
import { Glasses, Armchair, Heart, MessageCircle, Send, Bookmark } from 'lucide-react'
import { getTeamById } from '../data/teams'

const myTeam = getTeamById('samsung')
const opponentTeam = getTeamById('lg')

function Home() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen max-w-md mx-auto bg-gray-50 pb-10">
      <header className="bg-white px-5 pb-2 pt-6">
        <h1 className="text-lg font-extrabold tracking-tight text-gray-900">
          직관<span className="text-red-600">다이어리</span>
        </h1>
      </header>

      <main className="flex flex-col gap-4 px-5 pt-4">
        {/* 총 전적 */}
        <section className="rounded-2xl bg-black px-5 py-5 text-white shadow-sm">
          <p className="text-xs text-gray-300">총 11경기</p>
          <p className="mt-1 text-3xl font-extrabold">
            7승 4패 0무 <span className="text-red-500">63%</span>
          </p>
          <div className="mt-4 flex gap-3">
            <button
              onClick={() => navigate('/record-status')}
              className="flex-1 rounded-lg border border-white/30 py-2.5 text-sm font-medium text-white"
            >
              기록 현황
            </button>
            <button
              onClick={() => navigate('/record-status')}
              className="flex-1 rounded-lg bg-red-600 py-2.5 text-sm font-medium text-white"
            >
              기록하기
            </button>
          </div>
        </section>

        {/* 오늘의 경기 + 사이드 버튼 */}
        <section className="grid grid-cols-3 gap-3">
          <div className="col-span-2 rounded-2xl bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-gray-900">Today</span>
              <span className="text-xs text-gray-400">18:30 잠실</span>
            </div>
            <div className="mt-4 flex items-center justify-center gap-4">
              <div className="flex flex-col items-center gap-1">
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-full ${myTeam.bg} ${myTeam.text} text-xs font-bold`}
                >
                  {myTeam.short}
                </span>
                <span className="text-xs font-medium text-gray-700">{myTeam.short}</span>
                <span className="text-[10px] text-gray-400">테디</span>
              </div>
              <span className="text-xs font-semibold text-gray-400">VS</span>
              <div className="flex flex-col items-center gap-1">
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-full ${opponentTeam.bg} ${opponentTeam.text} text-xs font-bold`}
                >
                  {opponentTeam.short}
                </span>
                <span className="text-xs font-medium text-gray-700">{opponentTeam.short}</span>
                <span className="text-[10px] text-gray-400">카라스코</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <button className="flex flex-1 flex-col items-center justify-center gap-1 rounded-2xl bg-white p-3 text-center shadow-sm">
              <Glasses className="h-5 w-5 text-gray-700" />
              <span className="text-[11px] font-medium text-gray-600">시야 미리보기</span>
            </button>
            <button className="flex flex-1 flex-col items-center justify-center gap-1 rounded-2xl bg-white p-3 text-center shadow-sm">
              <Armchair className="h-5 w-5 text-gray-700" />
              <span className="text-[11px] font-medium text-gray-600">좌석 추천</span>
            </button>
          </div>
        </section>

        {/* KBO 순위 - 인스타 피드 느낌 */}
        <section className="overflow-hidden rounded-2xl bg-white shadow-sm">
          <div className="flex items-center gap-2 px-4 py-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-red-500 to-black text-xs font-bold text-white">
              KBO
            </span>
            <span className="text-sm font-semibold text-gray-800">KBO 공식</span>
          </div>
          <div className="flex aspect-square items-center justify-center bg-gradient-to-br from-gray-900 via-red-700 to-black">
            <p className="text-center text-lg font-bold text-white">
              순위
              <br />
              (KBO 인스타 처럼)
            </p>
          </div>
          <div className="flex items-center gap-4 px-4 py-3">
            <Heart className="h-5 w-5 text-gray-700" />
            <MessageCircle className="h-5 w-5 text-gray-700" />
            <Send className="h-5 w-5 text-gray-700" />
            <Bookmark className="ml-auto h-5 w-5 text-gray-700" />
          </div>
        </section>
      </main>
    </div>
  )
}

export default Home
