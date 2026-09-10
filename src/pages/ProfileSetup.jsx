import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, X } from 'lucide-react'
import { TEAMS, getTeamById } from '../data/teams'

const STEP_TEAM = 'team'
const STEP_NICKNAME = 'nickname'

function WelcomeModal({ onClose }) {
  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/40 px-8">
      <div className="w-full rounded-2xl bg-white p-6 text-center shadow-xl">
        <h2 className="text-xl font-bold text-gray-900">환영합니다!</h2>
        <p className="mt-3 text-sm text-gray-500">프로필을 완성해 주세요.</p>
        <div className="mt-6 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 rounded-lg border border-gray-300 py-3 text-sm font-medium text-gray-600"
          >
            이전
          </button>
          <button
            onClick={onClose}
            className="flex-1 rounded-lg bg-red-600 py-3 text-sm font-medium text-white"
          >
            완성하기
          </button>
        </div>
      </div>
    </div>
  )
}

function ConfirmModal({ team, nickname, onEdit, onStart }) {
  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/40 px-8">
      <div className="w-full rounded-2xl bg-white p-6 shadow-xl">
        <div className="space-y-2 text-center">
          <p className="text-sm text-gray-500">
            응원 구단 : <span className="font-semibold text-gray-900">{team?.name}</span>
          </p>
          <p className="text-sm text-gray-500">
            닉네임 : <span className="font-semibold text-gray-900">{nickname}</span>
          </p>
        </div>
        <div className="mt-6 flex gap-3">
          <button
            onClick={onEdit}
            className="flex-1 rounded-lg border border-gray-300 py-3 text-sm font-medium text-gray-600"
          >
            프로필 수정
          </button>
          <button
            onClick={onStart}
            className="flex-1 rounded-lg bg-red-600 py-3 text-sm font-medium text-white"
          >
            시작하기
          </button>
        </div>
      </div>
    </div>
  )
}

function ProfileSetup() {
  const navigate = useNavigate()
  const [step, setStep] = useState(STEP_TEAM)
  const [showWelcome, setShowWelcome] = useState(true)
  const [showConfirm, setShowConfirm] = useState(false)
  const [teamId, setTeamId] = useState(null)
  const [nickname, setNickname] = useState('')

  const selectedTeam = getTeamById(teamId)

  const handleSelectTeam = (id) => {
    setTeamId(id)
    setStep(STEP_NICKNAME)
  }

  const handleComplete = () => {
    if (!nickname.trim()) return
    setShowConfirm(true)
  }

  const handleBack = () => {
    if (step === STEP_NICKNAME) {
      setStep(STEP_TEAM)
    }
  }

  const handleStart = () => {
    navigate('/home')
  }

  return (
    <div className="relative min-h-screen max-w-md mx-auto flex flex-col bg-white">
      <div className="flex items-center px-4 py-4">
        {step === STEP_NICKNAME && (
          <button onClick={handleBack} aria-label="뒤로 가기">
            <ChevronLeft className="h-6 w-6 text-gray-700" />
          </button>
        )}
      </div>

      {step === STEP_TEAM && (
        <div className="flex flex-1 flex-col px-6">
          <h1 className="text-lg font-bold text-gray-900">응원 구단을 선택해주세요!</h1>
          <div className="mt-6 grid grid-cols-3 gap-4">
            {TEAMS.map((team) => (
              <button
                key={team.id}
                onClick={() => handleSelectTeam(team.id)}
                className="flex flex-col items-center gap-2"
              >
                <span
                  className={`flex h-16 w-16 items-center justify-center rounded-full ${team.bg} ${team.text} text-sm font-bold shadow-sm ring-2 ring-transparent transition active:ring-red-600`}
                >
                  {team.short}
                </span>
                <span className="text-xs text-gray-600">{team.short}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === STEP_NICKNAME && (
        <div className="flex flex-1 flex-col px-6">
          <h1 className="text-lg font-bold text-gray-900">사용하실 닉네임을 입력해주세요.</h1>
          <div className="relative mt-6">
            <input
              type="text"
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              placeholder="닉네임을 입력하세요"
              maxLength={12}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 pr-9 text-sm text-blue-600 outline-none focus:border-red-600"
            />
            {nickname && (
              <button
                onClick={() => setNickname('')}
                aria-label="전체 삭제"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <div className="mt-4 flex gap-3">
            <button
              onClick={() => setNickname('')}
              className="flex-1 rounded-lg border border-gray-300 py-3 text-sm font-medium text-gray-600"
            >
              전체삭제
            </button>
            <button
              onClick={handleComplete}
              disabled={!nickname.trim()}
              className="flex-1 rounded-lg bg-red-600 py-3 text-sm font-medium text-white disabled:opacity-40"
            >
              완료
            </button>
          </div>
        </div>
      )}

      {showWelcome && <WelcomeModal onClose={() => setShowWelcome(false)} />}

      {showConfirm && (
        <ConfirmModal
          team={selectedTeam}
          nickname={nickname}
          onEdit={() => setShowConfirm(false)}
          onStart={handleStart}
        />
      )}
    </div>
  )
}

export default ProfileSetup
