import { useNavigate } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'

function Login() {
  const navigate = useNavigate()

  const handleSocialLogin = () => {
    // 소셜 로그인 성공 후 프로필 설정 화면으로 이동
    navigate('/profile-setup')
  }

  return (
    <div className="flex min-h-screen max-w-md mx-auto flex-col items-center justify-between bg-white px-8 py-16">
      <div />

      <div className="flex flex-col items-center gap-10">
        <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-red-600">
          <span className="whitespace-nowrap text-lg font-extrabold tracking-tight text-red-600">
            우리 로고
          </span>
        </div>

        <div className="flex flex-col items-center gap-2">
          <h1 className="text-3xl font-bold text-gray-900">Hello (Welcome)!</h1>
          <p className="text-sm text-gray-500">choose login</p>
        </div>

        <div className="flex items-center gap-8">
          <button
            onClick={handleSocialLogin}
            aria-label="카카오로 로그인"
            className="flex h-16 w-16 items-center justify-center rounded-full bg-[#FEE500] shadow-sm transition active:scale-95"
          >
            <MessageCircle className="h-8 w-8 fill-black text-black" strokeWidth={0} />
          </button>

          <button
            onClick={handleSocialLogin}
            aria-label="네이버로 로그인"
            className="flex h-16 w-16 items-center justify-center rounded-full bg-[#03C75A] shadow-sm transition active:scale-95"
          >
            <span className="text-2xl font-black text-white">N</span>
          </button>
        </div>
      </div>

      <p className="text-xs text-gray-400">별도의 회원가입 없이 소셜 로그인으로 바로 시작하세요.</p>
    </div>
  )
}

export default Login
